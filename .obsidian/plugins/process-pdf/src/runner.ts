import { spawn } from "child_process";
import * as fs from "fs";
import * as path from "path";
import { diagnose } from "./diagnose";
import { Job, STEP_LABELS, Settings } from "./types";

const POLL_MS = 1000;

export interface RunCallbacks {
	onUpdate(): void;
	onFinish(): void;
}

/** Shell-Quoting für einfache Anführungszeichen. */
function sq(s: string): string {
	return `'${s.replace(/'/g, `'\\''`)}'`;
}

function truncate(s: string, n: number): string {
	const line = s.replace(/\s+/g, " ").trim();
	return line.length > n ? line.slice(0, n - 1) + "…" : line;
}

/**
 * Ein einzelner Pipeline-Lauf. Claude läuft als abgekoppelter Prozess und schreibt
 * Stream-JSON in eine Logdatei; dieser Lauf liest die Datei mit. Dadurch überlebt
 * der Lauf einen Obsidian-Neustart und kann danach wieder angehängt werden.
 */
export class JobRun {
	private offset = 0;
	private buffer = "";
	private timer: number | null = null;
	private resultIsError = false;
	private lastWikiWrite: string | undefined;
	private deadTicks = 0;
	private finished = false;

	constructor(
		readonly job: Job,
		private readonly vaultBase: string,
		private readonly runDir: string,
		private readonly cb: RunCallbacks,
	) {}

	private file(ext: string): string {
		return path.join(this.runDir, `${this.job.id}.${ext}`);
	}

	/** Lesbares Protokoll (für „Log öffnen“). */
	private log(line: string): void {
		const t = new Date().toTimeString().slice(0, 8);
		try {
			fs.appendFileSync(this.file("log"), `[${t}] ${line}\n`);
		} catch {
			/* Log ist optional */
		}
	}

	start(settings: Settings): void {
		fs.mkdirSync(this.runDir, { recursive: true });

		const job = this.job;
		const prompt = `/process-pdf ${job.pdfName}${job.context ? " " + job.context : ""}`;
		const args = [
			"-p",
			prompt,
			"--output-format",
			"stream-json",
			"--verbose",
			"--permission-mode",
			"bypassPermissions",
		];
		if (settings.model.trim()) args.push("--model", settings.model.trim());
		args.push(...settings.extraArgs.split(/\s+/).filter(Boolean));

		const claude = settings.claudePath.trim() || "claude";
		const script =
			`cd ${sq(this.vaultBase)} && ` +
			`${[claude, ...args].map(sq).join(" ")} ` +
			`> ${sq(this.file("jsonl"))} 2> ${sq(this.file("err"))} < /dev/null; ` +
			`echo $? > ${sq(this.file("exit"))}`;

		const env = { ...process.env };
		delete env.CLAUDECODE;
		delete env.CLAUDE_CODE_ENTRYPOINT;

		// -l -i: Login- und interaktive Shell, damit PATH aus .zprofile/.zshrc gilt
		// (Obsidian aus dem Dock gestartet kennt sonst weder claude noch marker_single).
		const child = spawn("/bin/zsh", ["-lic", script], {
			detached: true,
			stdio: "ignore",
			env,
		});
		child.on("error", (err) => this.fail(`Start fehlgeschlagen: ${err.message}`));
		child.unref();

		job.status = "running";
		job.startedAt = Date.now();
		job.step = 1;
		job.pid = child.pid;
		this.attach();
	}

	/** Logdatei (erneut) mitlesen – auch nach einem Obsidian-Neustart. */
	attach(): void {
		// Die Logdatei wird komplett neu eingelesen, das lesbare Protokoll also neu aufgebaut.
		fs.rmSync(this.file("log"), { force: true });
		this.offset = 0;
		this.buffer = "";
		this.tick();
		this.timer = window.setInterval(() => this.tick(), POLL_MS);
	}

	/** Nur das Mitlesen beenden, der Prozess läuft weiter. */
	detach(): void {
		if (this.timer !== null) window.clearInterval(this.timer);
		this.timer = null;
	}

	cancel(): void {
		if (this.job.pid) {
			try {
				// Negative PID = ganze Prozessgruppe (zsh + claude + marker)
				process.kill(-this.job.pid, "SIGTERM");
			} catch {
				/* bereits beendet */
			}
		}
		this.job.status = "cancelled";
		this.finish();
	}

	private tick(): void {
		if (this.finished) return;
		this.readNew();

		const exitFile = this.file("exit");
		if (fs.existsSync(exitFile)) {
			this.readNew();
			const code = parseInt(fs.readFileSync(exitFile, "utf8").trim(), 10);
			this.complete(code);
			return;
		}

		if (!this.isAlive()) {
			// Exit-Datei wird direkt nach Prozessende geschrieben – kurz Luft lassen.
			if (++this.deadTicks >= 3) this.fail("Prozess wurde unerwartet beendet.");
		}
	}

	private isAlive(): boolean {
		if (!this.job.pid) return false;
		try {
			process.kill(this.job.pid, 0);
			return true;
		} catch {
			return false;
		}
	}

	private readNew(): void {
		const logFile = this.file("jsonl");
		let fd: number;
		try {
			fd = fs.openSync(logFile, "r");
		} catch {
			return;
		}
		try {
			const size = fs.fstatSync(fd).size;
			if (size <= this.offset) return;
			const chunk = Buffer.alloc(size - this.offset);
			fs.readSync(fd, chunk, 0, chunk.length, this.offset);
			this.offset = size;
			this.buffer += chunk.toString("utf8");
		} finally {
			fs.closeSync(fd);
		}

		const lines = this.buffer.split("\n");
		this.buffer = lines.pop() ?? "";
		let changed = false;
		for (const line of lines) {
			if (!line.trim()) continue;
			try {
				this.handle(JSON.parse(line));
				changed = true;
			} catch {
				/* keine JSON-Zeile */
			}
		}
		if (changed) this.cb.onUpdate();
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	private handle(ev: any): void {
		const job = this.job;

		if (ev.type === "system" && ev.subtype === "init") {
			job.sessionId = ev.session_id;
			return;
		}

		if (ev.type === "assistant" && Array.isArray(ev.message?.content)) {
			const nested = !!ev.parent_tool_use_id;
			for (const block of ev.message.content) {
				if (block.type === "text" && typeof block.text === "string") {
					this.parseSteps(block.text);
					this.log(`Claude: ${block.text.trim().slice(0, 2000)}`);
				} else if (block.type === "tool_use") {
					this.toolHint(block.name, block.input ?? {}, nested);
					job.activity = (nested ? "↳ " : "") + describeTool(block.name, block.input ?? {});
					this.log(job.activity);
				}
			}
			return;
		}

		if (ev.type === "result") {
			job.summary = typeof ev.result === "string" ? ev.result : undefined;
			this.log(`Ergebnis (${ev.subtype}): ${job.summary ?? ""}`);
			job.costUsd = ev.total_cost_usd;
			this.resultIsError = !!ev.is_error || ev.subtype !== "success";
			job.resultNote = extractNote(job.summary) ?? this.lastWikiWrite;
		}
	}

	private parseSteps(text: string): void {
		for (const m of text.matchAll(/Schritt\s*(\d)\s*\/\s*4\s*abgeschlossen/g)) {
			this.bumpStep(Math.min(parseInt(m[1], 10) + 1, 4));
		}
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	private toolHint(name: string, input: any, nested: boolean): void {
		if (name === "Bash" && /marker_single/.test(input.command ?? "")) this.bumpStep(1);
		if (name === "Skill") {
			const skill = String(input.skill ?? "");
			if (skill.includes("clean-marker-logos")) this.bumpStep(2);
			if (skill.includes("integrate-marker-output")) this.bumpStep(3);
			if (skill.includes("reformat-notes")) this.bumpStep(4);
		}
		if (!nested && (name === "Agent" || name === "Task") && this.job.step >= 3) this.bumpStep(4);

		if (!nested && (name === "Write" || name === "Edit")) {
			const rel = this.toVaultPath(String(input.file_path ?? ""));
			if (rel?.startsWith("wiki/") && rel.endsWith(".md")) this.lastWikiWrite = rel;
		}
	}

	private bumpStep(step: number): void {
		if (step > this.job.step) this.job.step = step;
	}

	private toVaultPath(p: string): string | undefined {
		if (!p) return undefined;
		if (!path.isAbsolute(p)) return p;
		const rel = path.relative(this.vaultBase, p);
		return rel.startsWith("..") ? undefined : rel;
	}

	private complete(code: number): void {
		const job = this.job;
		if (code === 0 && !this.resultIsError) {
			job.status = "done";
		} else {
			job.status = "error";
			const raw = this.resultIsError && job.summary ? job.summary : this.stderrTail() || `Exit-Code ${code}`;
			job.error = this.describeError(raw);
		}
		this.finish();
	}

	private fail(message: string): void {
		this.job.status = "error";
		this.job.error = this.describeError(this.stderrTail() || message);
		this.finish();
	}

	/** „Schritt 2 (Logos): Ursache“ – bekannte Fehler als Klartext, sonst gekürzte Rohmeldung. */
	private describeError(raw: string): string {
		const step = this.job.step;
		const where = step >= 1 ? `Schritt ${step} (${STEP_LABELS[step - 1]}): ` : "";
		const cause = diagnose(`${raw}\n${this.stderrTail()}`) ?? truncate(raw, 300);
		this.log(`Fehler: ${where}${cause}`);
		return where + cause;
	}

	private stderrFull(): string {
		try {
			return fs.readFileSync(this.file("err"), "utf8").trim().slice(-4000);
		} catch {
			return "";
		}
	}

	private stderrTail(): string {
		try {
			const err = fs.readFileSync(this.file("err"), "utf8").trim();
			return err ? truncate(err.slice(-600), 400) : "";
		} catch {
			return "";
		}
	}

	private finish(): void {
		if (this.finished) return;
		this.finished = true;
		const err = this.stderrFull();
		if (err) this.log(`stderr:\n${err}`);
		this.detach();
		this.job.finishedAt = Date.now();
		this.job.pid = undefined;
		this.cb.onFinish();
	}
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function describeTool(name: string, input: any): string {
	switch (name) {
		case "Bash":
			return `$ ${truncate(String(input.command ?? ""), 140)}`;
		case "Read":
		case "Write":
		case "Edit":
			return `${name} ${path.basename(String(input.file_path ?? ""))}`;
		case "Skill":
			return `Skill ${input.skill ?? ""}`;
		case "Agent":
		case "Task":
			return `Agent: ${truncate(String(input.description ?? ""), 100)}`;
		default:
			return name;
	}
}

function extractNote(summary: string | undefined): string | undefined {
	const m = summary?.match(/Wiki:\s*`?(wiki\/[^`\n]+?\.md)/);
	return m?.[1];
}
