import { execFileSync } from "child_process";
import * as fs from "fs";
import * as path from "path";

/** Zustand des Vaults beim Start eines Laufs. */
export interface Snapshot {
	head: string;
	/** Schon vor dem Lauf geänderte Dateien → Fingerabdruck (Größe:mtime) */
	dirty: Record<string, string>;
}

export interface RevertPlan {
	/** HEAD liegt vor dem Lauf-Start und muss zurückgesetzt werden (Pipeline hat committet) */
	reset: boolean;
	/** Dateien, die auf den Stand vor dem Lauf zurückgesetzt werden */
	restore: string[];
	/** Neu angelegte Dateien, die gelöscht werden */
	remove: string[];
	/** Dateien, die schon vorher geändert waren und der Lauf erneut angefasst hat – bleiben unberührt */
	skipped: string[];
}

/** Von der Rücksetzung ausgenommen: Plugin-Daten und die Eingabe-PDFs der Warteschlange. */
const IGNORED_PREFIXES = [".obsidian/", "marker/input/"];

function git(base: string, args: string[]): string {
	return execFileSync("git", args, { cwd: base, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
}

function ignored(p: string): boolean {
	return IGNORED_PREFIXES.some((x) => p.startsWith(x));
}

function fingerprint(base: string, rel: string): string {
	try {
		const st = fs.statSync(path.join(base, rel));
		return `${st.size}:${Math.round(st.mtimeMs)}`;
	} catch {
		return "gone";
	}
}

/** Pfade aller geänderten/neuen Dateien laut `git status`. */
function statusPaths(base: string): string[] {
	const out = git(base, ["status", "--porcelain", "-z", "-uall"]);
	const parts = out.split("\0");
	const paths: string[] = [];
	for (let i = 0; i < parts.length; i++) {
		const entry = parts[i];
		if (entry.length < 4) continue;
		const xy = entry.slice(0, 2);
		paths.push(entry.slice(3));
		if (xy.includes("R") || xy.includes("C")) i++; // nächster Eintrag = ursprünglicher Pfad
	}
	return paths.filter((p) => !ignored(p));
}

export function takeSnapshot(base: string): Snapshot | undefined {
	try {
		const head = git(base, ["rev-parse", "HEAD"]).trim();
		const dirty: Record<string, string> = {};
		for (const p of statusPaths(base)) dirty[p] = fingerprint(base, p);
		return { head, dirty };
	} catch {
		return undefined;
	}
}

function existsInCommit(base: string, head: string, rel: string): boolean {
	try {
		execFileSync("git", ["cat-file", "-e", `${head}:${rel}`], { cwd: base, stdio: "ignore" });
		return true;
	} catch {
		return false;
	}
}

export function planRevert(base: string, snap: Snapshot): RevertPlan {
	const plan: RevertPlan = { reset: false, restore: [], remove: [], skipped: [] };
	const files = new Set(statusPaths(base));

	const head = git(base, ["rev-parse", "HEAD"]).trim();
	if (head !== snap.head) {
		let isAncestor = true;
		try {
			execFileSync("git", ["merge-base", "--is-ancestor", snap.head, head], { cwd: base, stdio: "ignore" });
		} catch {
			isAncestor = false;
		}
		if (isAncestor) {
			plan.reset = true;
			const diff = git(base, ["diff", "--name-only", "-z", snap.head, head]);
			for (const p of diff.split("\0")) if (p && !ignored(p)) files.add(p);
		}
	}

	for (const p of [...files].sort()) {
		const before = snap.dirty[p];
		if (before !== undefined) {
			if (before !== fingerprint(base, p)) plan.skipped.push(p);
			continue;
		}
		(existsInCommit(base, snap.head, p) ? plan.restore : plan.remove).push(p);
	}
	return plan;
}

export function applyRevert(base: string, snap: Snapshot, plan: RevertPlan): void {
	if (plan.reset) git(base, ["reset", "--mixed", "-q", snap.head]);
	for (const p of plan.restore) git(base, ["checkout", "--", p]);
	for (const p of plan.remove) {
		try {
			git(base, ["rm", "-f", "-q", "--cached", "--ignore-unmatch", "--", p]);
		} catch {
			/* nicht im Index */
		}
		fs.rmSync(path.join(base, p), { force: true });
		// leere Ordner aufräumen
		let dir = path.dirname(path.join(base, p));
		while (dir.startsWith(base) && dir !== base) {
			try {
				fs.rmdirSync(dir);
			} catch {
				break;
			}
			dir = path.dirname(dir);
		}
	}
}
