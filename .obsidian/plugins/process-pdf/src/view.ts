import { ItemView, WorkspaceLeaf, setIcon } from "obsidian";
import type ProcessPdfPlugin from "./main";
import { Job, STEP_LABELS } from "./types";

export const VIEW_TYPE = "process-pdf-view";

const STATUS_TEXT: Record<Job["status"], string> = {
	queued: "Wartet",
	running: "Läuft",
	done: "Fertig",
	error: "Fehler",
	cancelled: "Abgebrochen",
};

export class ProcessPdfView extends ItemView {
	private fileInput!: HTMLInputElement;
	private listEl!: HTMLElement;

	constructor(
		leaf: WorkspaceLeaf,
		private readonly plugin: ProcessPdfPlugin,
	) {
		super(leaf);
	}

	getViewType(): string {
		return VIEW_TYPE;
	}

	getDisplayText(): string {
		return "PDF verarbeiten";
	}

	getIcon(): string {
		return "file-input";
	}

	async onOpen(): Promise<void> {
		const root = this.contentEl;
		root.empty();
		root.addClass("process-pdf-view");

		const drop = root.createDiv({ cls: "process-pdf-drop" });
		setIcon(drop.createDiv({ cls: "process-pdf-drop-icon" }), "file-up");
		drop.createDiv({ text: "PDF hierher ziehen" });
		drop.createDiv({ cls: "process-pdf-drop-sub", text: "oder klicken zum Auswählen" });

		this.fileInput = root.createEl("input", {
			type: "file",
			attr: { accept: ".pdf,application/pdf", multiple: "" },
		});
		this.fileInput.hide();
		this.fileInput.addEventListener("change", () => {
			const files = Array.from(this.fileInput.files ?? []);
			this.fileInput.value = "";
			void this.plugin.addExternalFiles(files);
		});

		drop.addEventListener("click", () => this.pickFiles());
		drop.addEventListener("dragover", (e) => {
			e.preventDefault();
			drop.addClass("is-over");
		});
		drop.addEventListener("dragleave", () => drop.removeClass("is-over"));
		drop.addEventListener("drop", (e) => {
			e.preventDefault();
			drop.removeClass("is-over");
			const files = Array.from(e.dataTransfer?.files ?? []).filter(
				(f) => f.name.toLowerCase().endsWith(".pdf"),
			);
			void this.plugin.addExternalFiles(files);
		});

		this.listEl = root.createDiv({ cls: "process-pdf-list" });
		this.render();

		// Laufzeiten jede Sekunde aktualisieren, ohne alles neu zu zeichnen
		this.registerInterval(window.setInterval(() => this.updateTimes(), 1000));
	}

	pickFiles(): void {
		this.fileInput?.click();
	}

	render(): void {
		if (!this.listEl) return;
		const list = this.listEl;
		// Scrollposition halten, sonst springt die Liste beim Neuzeichnen nach oben
		const scrollTop = this.contentEl.scrollTop;
		list.empty();

		const jobs = [...this.plugin.data.jobs].reverse();
		if (!jobs.length) return;

		if (jobs.some((j) => isFinished(j))) {
			const bar = list.createDiv({ cls: "process-pdf-toolbar" });
			bar.createEl("button", { text: "Erledigte entfernen" }).onclick = () =>
				this.plugin.clearFinished();
		}

		for (const job of jobs) this.renderJob(list, job);
		this.contentEl.scrollTop = scrollTop;
	}

	private renderJob(parent: HTMLElement, job: Job): void {
		const card = parent.createDiv({ cls: `process-pdf-job is-${job.status}` });

		const head = card.createDiv({ cls: "process-pdf-job-head" });
		head.createDiv({ cls: "process-pdf-job-title", text: job.pdfName });
		head.createDiv({ cls: "process-pdf-badge", text: STATUS_TEXT[job.status] });

		const meta = card.createDiv({ cls: "process-pdf-job-meta" });
		meta.createSpan({ text: job.subjectLabel });
		meta.createSpan({ cls: "process-pdf-time", attr: { "data-job": job.id }, text: elapsed(job) });
		if (job.costUsd !== undefined) meta.createSpan({ text: `$${job.costUsd.toFixed(2)}` });

		if (job.status !== "queued") {
			const steps = card.createDiv({ cls: "process-pdf-steps" });
			STEP_LABELS.forEach((label, i) => {
				const n = i + 1;
				let state = "todo";
				if (job.status === "done" || n < job.step) state = "done";
				else if (n === job.step) state = job.status === "running" ? "active" : "failed";
				const seg = steps.createDiv({ cls: `process-pdf-step is-${state}` });
				seg.createDiv({ cls: "process-pdf-step-bar" });
				seg.createDiv({ cls: "process-pdf-step-label", text: label });
			});
		}

		if (job.error) card.createDiv({ cls: "process-pdf-error", text: job.error });

		const actions = card.createDiv({ cls: "process-pdf-actions" });
		if (job.status === "done" && job.resultNote) {
			button(actions, "Notiz öffnen", "file-text", () => this.plugin.openNote(job), true);
		}
		if (job.status === "running" || job.status === "queued") {
			button(actions, "Abbrechen", "x", () => this.plugin.cancelJob(job));
		}
		if (job.status === "error" || job.status === "cancelled") {
			button(actions, "Erneut", "rotate-ccw", () => void this.plugin.retryJob(job));
		}
		if (this.plugin.canRevert(job)) {
			button(actions, "Änderungen zurücksetzen", "undo-2", () => void this.plugin.revertJob(job));
		}
		if (job.status === "error") {
			button(actions, "Log öffnen", "scroll-text", () => void this.plugin.openLog(job));
		}
		if (job.sessionId && isFinished(job)) {
			button(actions, "Session-ID kopieren", "copy", () => this.plugin.copySession(job));
		}
		if (isFinished(job)) {
			button(actions, "Entfernen", "trash-2", () => this.plugin.removeJob(job));
		}
	}

	private updateTimes(): void {
		if (!this.listEl) return;
		for (const job of this.plugin.data.jobs) {
			if (job.status !== "running") continue;
			const el = this.listEl.querySelector(`.process-pdf-time[data-job="${job.id}"]`);
			if (el) el.textContent = elapsed(job);
		}
	}
}

function isFinished(job: Job): boolean {
	return job.status === "done" || job.status === "error" || job.status === "cancelled";
}

function button(
	parent: HTMLElement,
	text: string,
	icon: string,
	onClick: () => void,
	cta = false,
): void {
	const b = parent.createEl("button", { cls: cta ? "mod-cta" : "" });
	setIcon(b.createSpan({ cls: "process-pdf-btn-icon" }), icon);
	b.createSpan({ text });
	b.onclick = onClick;
}

function elapsed(job: Job): string {
	if (!job.startedAt) return "wartet";
	const ms = (job.finishedAt ?? Date.now()) - job.startedAt;
	const s = Math.floor(ms / 1000);
	const m = Math.floor(s / 60);
	const h = Math.floor(m / 60);
	const pad = (n: number) => String(n).padStart(2, "0");
	return h ? `${h}:${pad(m % 60)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}
