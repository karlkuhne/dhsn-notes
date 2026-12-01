import {
	App,
	FileSystemAdapter,
	Notice,
	Plugin,
	PluginSettingTab,
	Setting,
	TFile,
	debounce,
} from "obsidian";
import * as fs from "fs";
import * as path from "path";
import { applyRevert, planRevert, takeSnapshot } from "./git";
import { JobRequest, askJobs, choose } from "./modal";
import { JobRun } from "./runner";
import { DEFAULT_SETTINGS, Job, PluginData } from "./types";
import { ProcessPdfView, VIEW_TYPE } from "./view";

const INPUT_DIR = "marker/input";

export default class ProcessPdfPlugin extends Plugin {
	data!: PluginData;
	private runs = new Map<string, JobRun>();
	private vaultBase = "";
	/** Nach einem Abbruch pausiert die Warteschlange, bis über das Zurücksetzen entschieden ist. */
	private holdQueue = false;

	private saveSoon = debounce(() => void this.saveData(this.data), 1000, true);

	async onload(): Promise<void> {
		const adapter = this.app.vault.adapter;
		if (!(adapter instanceof FileSystemAdapter)) {
			new Notice("Process PDF funktioniert nur in der Desktop-App.");
			return;
		}
		this.vaultBase = adapter.getBasePath();

		const loaded = (await this.loadData()) as Partial<PluginData> | null;
		this.data = {
			settings: { ...DEFAULT_SETTINGS, ...loaded?.settings },
			jobs: loaded?.jobs ?? [],
		};

		this.registerView(VIEW_TYPE, (leaf) => new ProcessPdfView(leaf, this));
		this.addRibbonIcon("file-input", "PDF verarbeiten", () => void this.activateView());

		this.addCommand({
			id: "open-view",
			name: "Übersicht öffnen",
			callback: () => void this.activateView(),
		});
		this.addCommand({
			id: "pick-pdf",
			name: "PDF auswählen und verarbeiten",
			callback: async () => (await this.activateView())?.pickFiles(),
		});

		this.registerEvent(
			this.app.workspace.on("file-menu", (menu, file) => {
				if (!(file instanceof TFile) || file.extension !== "pdf") return;
				menu.addItem((item) =>
					item
						.setTitle("Mit process-pdf verarbeiten")
						.setIcon("file-input")
						.onClick(() => void this.addVaultFile(file)),
				);
			}),
		);

		this.addSettingTab(new ProcessPdfSettingTab(this.app, this));
		this.app.workspace.onLayoutReady(() => this.resume());
	}

	onunload(): void {
		// Nur das Mitlesen stoppen – laufende Pipelines laufen weiter und werden
		// beim nächsten Laden wieder angehängt.
		for (const run of this.runs.values()) run.detach();
		void this.saveData(this.data);
	}

	// ---------- Ansicht ----------

	async activateView(): Promise<ProcessPdfView | null> {
		const { workspace } = this.app;
		let leaf = workspace.getLeavesOfType(VIEW_TYPE)[0];
		if (!leaf) {
			const right = workspace.getRightLeaf(false);
			if (!right) return null;
			leaf = right;
			await leaf.setViewState({ type: VIEW_TYPE, active: true });
		}
		await workspace.revealLeaf(leaf);
		return leaf.view instanceof ProcessPdfView ? leaf.view : null;
	}

	private refresh(): void {
		for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
			if (leaf.view instanceof ProcessPdfView) leaf.view.render();
		}
	}

	private changed(): void {
		this.saveSoon();
		this.refresh();
	}

	// ---------- PDFs annehmen ----------

	async addExternalFiles(files: File[]): Promise<void> {
		if (!files.length) return;
		const reqs = await askJobs(this.app, files.map((f) => f.name));
		if (!reqs) return;
		for (const [i, req] of reqs.entries()) {
			try {
				const data = Buffer.from(await files[i].arrayBuffer());
				req.pdfName = this.writeInput(req.pdfName, data);
				this.enqueue(req);
			} catch (e) {
				new Notice(`PDF konnte nicht kopiert werden: ${(e as Error).message}`);
			}
		}
	}

	async addVaultFile(file: TFile): Promise<void> {
		const reqs = await askJobs(this.app, [file.name]);
		if (!reqs) return;
		try {
			const data = fs.readFileSync(path.join(this.vaultBase, file.path));
			reqs[0].pdfName = this.writeInput(reqs[0].pdfName, data);
			this.enqueue(reqs[0]);
		} catch (e) {
			new Notice(`PDF konnte nicht kopiert werden: ${(e as Error).message}`);
		}
	}

	/** Schreibt die PDF nach marker/input/. Gleicher Inhalt → wiederverwenden, sonst eindeutiger Name. */
	private writeInput(name: string, data: Buffer): string {
		const dir = path.join(this.vaultBase, INPUT_DIR);
		fs.mkdirSync(dir, { recursive: true });

		const stem = name.replace(/\.pdf$/i, "");
		for (let i = 1; ; i++) {
			const candidate = i === 1 ? `${stem}.pdf` : `${stem}_${i}.pdf`;
			const target = path.join(dir, candidate);
			if (!fs.existsSync(target)) {
				fs.writeFileSync(target, data);
				return candidate;
			}
			if (fs.readFileSync(target).equals(data)) return candidate;
		}
	}

	// ---------- Warteschlange ----------

	private enqueue(req: JobRequest): void {
		this.data.jobs.push({
			id: newId(),
			...req,
			status: "queued",
			step: 0,
			createdAt: Date.now(),
		});
		this.changed();
		void this.activateView();
		this.processQueue();
	}

	private runDir(): string {
		return path.join(this.vaultBase, this.manifest.dir ?? ".obsidian/plugins/process-pdf", "runs");
	}

	private newRun(job: Job): JobRun {
		const run = new JobRun(job, this.vaultBase, this.runDir(), {
			onUpdate: () => this.changed(),
			onFinish: () => {
				this.notify(job);
				this.changed();
				this.processQueue();
			},
		});
		this.runs.set(job.id, run);
		return run;
	}

	/** Startet den nächsten wartenden Job, falls gerade keiner läuft (Skill verlangt sequenziell). */
	private processQueue(): void {
		if (this.holdQueue || this.data.jobs.some((j) => j.status === "running")) return;
		const next = this.data.jobs.find((j) => j.status === "queued");
		if (!next) return;
		next.snapshot = takeSnapshot(this.vaultBase);
		next.reverted = false;
		this.newRun(next).start(this.data.settings);
		this.changed();
	}

	/** Nach dem Laden: laufende Pipelines wieder anhängen, dann Warteschlange fortsetzen. */
	private resume(): void {
		for (const job of this.data.jobs) {
			if (job.status === "running") this.newRun(job).attach();
		}
		this.processQueue();
		this.refresh();
	}

	cancelJob(job: Job): void {
		if (job.status === "queued") {
			job.status = "cancelled";
			job.finishedAt = Date.now();
			this.changed();
			return;
		}
		if (!confirm(`Pipeline für „${job.pdfName}“ abbrechen?`)) return;
		// Warteschlange anhalten, damit der nächste Job nicht in die Änderungen dieses Laufs hineinläuft.
		this.holdQueue = true;
		this.runs.get(job.id)?.cancel();
		window.setTimeout(() => {
			void this.offerRevert(job, [{ text: "Behalten", value: "keep" }]).finally(() => {
				this.holdQueue = false;
				this.processQueue();
			});
		}, 1500);
	}

	/** Spätere Läufe haben den Vault weiter verändert → Zurücksetzen wäre nicht mehr eindeutig. */
	canRevert(job: Job): boolean {
		if (!job.snapshot || job.reverted) return false;
		if (job.status !== "error" && job.status !== "cancelled") return false;
		return !this.data.jobs.some((j) => j !== job && (j.startedAt ?? 0) >= (job.startedAt ?? 0) && j.status !== "queued");
	}

	/**
	 * Zeigt, was der Lauf verändert hat, und fragt nach.
	 * Liefert "revert", wenn zurückgesetzt wurde, sonst die gewählte Alternative (oder null).
	 */
	private async offerRevert(job: Job, alternatives: Array<{ text: string; value: string; cta?: boolean }>): Promise<string | null> {
		if (!job.snapshot) return alternatives[0]?.value ?? null;
		let plan;
		try {
			plan = planRevert(this.vaultBase, job.snapshot);
		} catch (e) {
			new Notice(`Änderungen konnten nicht ermittelt werden: ${(e as Error).message}`);
			return alternatives[0]?.value ?? null;
		}
		if (!plan.restore.length && !plan.remove.length && !plan.reset) {
			job.snapshot = undefined;
			this.changed();
			return alternatives[0]?.value ?? null;
		}

		const lines = [
			`Der Lauf für „${job.pdfName}“ hat ${plan.restore.length + plan.remove.length} Dateien verändert.`,
			"Beim Zurücksetzen werden geänderte Dateien wiederhergestellt und neu angelegte gelöscht." +
				(plan.reset ? " Commits dieses Laufs werden rückgängig gemacht (Änderungen bleiben nicht erhalten)." : ""),
		];
		if (plan.skipped.length) {
			lines.push(`${plan.skipped.length} Datei(en) hattest du schon vorher geändert – sie bleiben unberührt.`);
		}
		const list = [
			...plan.restore.map((f) => `wiederherstellen  ${f}`),
			...plan.remove.map((f) => `löschen  ${f}`),
		];
		const choice = await choose(this.app, "Änderungen zurücksetzen?", lines, list, [
			...alternatives,
			{ text: "Zurücksetzen", value: "revert", warning: true },
		]);
		if (choice !== "revert") return choice;

		try {
			applyRevert(this.vaultBase, job.snapshot, plan);
			job.snapshot = undefined;
			job.reverted = true;
			this.changed();
			new Notice(`${plan.restore.length + plan.remove.length} Dateien zurückgesetzt.`);
			return "revert";
		} catch (e) {
			new Notice(`Zurücksetzen fehlgeschlagen: ${(e as Error).message}`, 10000);
			return null;
		}
	}

	async revertJob(job: Job): Promise<void> {
		await this.offerRevert(job, [{ text: "Abbrechen", value: "cancel" }]);
	}

	/** Vor einem Neustart: halb fertige Änderungen des fehlgeschlagenen Laufs anbieten zurückzusetzen. */
	async retryJob(job: Job): Promise<void> {
		if (this.canRevert(job)) {
			const result = await this.offerRevert(job, [
				{ text: "Abbrechen", value: "cancel" },
				{ text: "Ohne Zurücksetzen starten", value: "keep" },
			]);
			if (result === "cancel" || result === null) return;
		}
		this.restart(job);
	}

	private restart(job: Job): void {
		this.forget(job);
		Object.assign(job, {
			id: newId(),
			status: "queued",
			step: 0,
			createdAt: Date.now(),
			startedAt: undefined,
			finishedAt: undefined,
			pid: undefined,
			sessionId: undefined,
			activity: undefined,
			resultNote: undefined,
			summary: undefined,
			error: undefined,
			costUsd: undefined,
			snapshot: undefined,
			reverted: undefined,
		} satisfies Partial<Job>);
		this.data.jobs = [...this.data.jobs.filter((j) => j !== job), job];
		this.changed();
		this.processQueue();
	}

	removeJob(job: Job): void {
		this.forget(job);
		this.data.jobs = this.data.jobs.filter((j) => j !== job);
		this.deleteInputIfUnused(job.pdfName);
		this.changed();
	}

	clearFinished(): void {
		for (const job of this.data.jobs) {
			if (job.status !== "queued" && job.status !== "running") this.forget(job);
		}
		const removed = this.data.jobs.filter((j) => j.status !== "queued" && j.status !== "running");
		this.data.jobs = this.data.jobs.filter((j) => j.status === "queued" || j.status === "running");
		for (const job of removed) this.deleteInputIfUnused(job.pdfName);
		this.changed();
	}

	/** Löscht die PDF aus marker/input/, sofern kein verbleibender Job sie noch braucht. */
	private deleteInputIfUnused(pdfName: string): void {
		if (this.data.jobs.some((j) => j.pdfName === pdfName)) return;
		fs.rmSync(path.join(this.vaultBase, INPUT_DIR, pdfName), { force: true });
	}

	/** Lauf-Dateien und Caches eines Jobs entfernen. */
	private forget(job: Job): void {
		this.runs.delete(job.id);
		for (const ext of ["jsonl", "err", "exit", "log"]) {
			fs.rmSync(path.join(this.runDir(), `${job.id}.${ext}`), { force: true });
		}
	}

	// ---------- Ergebnisse ----------

	async openNote(job: Job): Promise<void> {
		const file = job.resultNote && this.app.vault.getAbstractFileByPath(job.resultNote);
		if (file instanceof TFile) {
			await this.app.workspace.getLeaf(true).openFile(file);
		} else {
			new Notice(`Notiz nicht gefunden: ${job.resultNote ?? "–"}`);
		}
	}

	/** Lesbares Protokoll eines Laufs im Standardprogramm öffnen. */
	async openLog(job: Job): Promise<void> {
		const file = path.join(this.runDir(), `${job.id}.log`);
		if (!fs.existsSync(file)) {
			new Notice("Für diesen Lauf gibt es kein Protokoll.");
			return;
		}
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const { shell } = (window as any).require("electron");
		const err = await shell.openPath(file);
		if (err) shell.showItemInFolder(file);
	}

	async copySession(job: Job): Promise<void> {
		await navigator.clipboard.writeText(`claude --resume ${job.sessionId}`);
		new Notice("Befehl zum Fortsetzen kopiert.");
	}

	private notify(job: Job): void {
		const text =
			job.status === "done"
				? `✓ ${job.pdfName} verarbeitet`
				: job.status === "cancelled"
					? `${job.pdfName} abgebrochen`
					: `✗ ${job.pdfName}: Fehler`;
		new Notice(text, 8000);
		if (this.data.settings.systemNotification && job.status !== "cancelled") {
			new Notification("Process PDF", { body: job.resultNote ?? text });
		}
	}
}

function newId(): string {
	return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

class ProcessPdfSettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private readonly plugin: ProcessPdfPlugin,
	) {
		super(app, plugin);
	}

	display(): void {
		const { containerEl } = this;
		const s = this.plugin.data.settings;
		const save = () => void this.plugin.saveData(this.plugin.data);
		containerEl.empty();

		new Setting(containerEl)
			.setName("Pfad zu claude")
			.setDesc("Leer lassen, um claude aus dem PATH der Login-Shell zu verwenden.")
			.addText((t) =>
				t
					.setPlaceholder("claude")
					.setValue(s.claudePath)
					.onChange((v) => {
						s.claudePath = v;
						save();
					}),
			);

		new Setting(containerEl)
			.setName("Modell")
			.setDesc("Optional, z.B. opus oder sonnet. Leer = Standard aus Claude Code.")
			.addText((t) =>
				t.setValue(s.model).onChange((v) => {
					s.model = v;
					save();
				}),
			);

		new Setting(containerEl)
			.setName("Zusätzliche Argumente")
			.setDesc("Werden an claude -p angehängt, durch Leerzeichen getrennt.")
			.addText((t) =>
				t.setValue(s.extraArgs).onChange((v) => {
					s.extraArgs = v;
					save();
				}),
			);

		new Setting(containerEl)
			.setName("Systembenachrichtigung")
			.setDesc("macOS-Benachrichtigung, wenn eine Pipeline fertig ist.")
			.addToggle((t) =>
				t.setValue(s.systemNotification).onChange((v) => {
					s.systemNotification = v;
					save();
				}),
			);
	}
}
