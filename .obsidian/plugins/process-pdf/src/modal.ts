import { App, Modal, Setting, TFile } from "obsidian";
import {
	Subject,
	chapterNumber,
	listChapters,
	listSubjects,
	nextChapterNumber,
	sanitizePdfName,
} from "./vault-info";

export interface JobRequest {
	pdfName: string;
	context: string;
	subjectLabel: string;
}

const AUTO = "__auto";
const NEW = "__new";

const UNATTENDED_HINT =
	"Unbeaufsichtigter Lauf über das Obsidian-Plugin: keine Rückfragen stellen, " +
	"bei Unklarheiten selbst sinnvoll entscheiden und das in der Zusammenfassung nennen.";

/** Formular, das aus Fach/Kapitel/Hinweisen den Kontext für /process-pdf baut. */
export class ProcessPdfModal extends Modal {
	private subjects: Subject[];
	private pdfNames: string[];
	private subjectKey = AUTO;
	private mode: "new" | "append" = "new";
	private chapter = "";
	private appendTo: TFile | null = null;
	private notes = "";

	private dynamicEl!: HTMLElement;
	private submitted = false;

	constructor(
		app: App,
		private readonly originalNames: string[],
		private readonly onDone: (reqs: JobRequest[] | null) => void,
	) {
		super(app);
		this.subjects = listSubjects(app);
		this.pdfNames = originalNames.map(sanitizePdfName);
	}

	onOpen(): void {
		const { contentEl } = this;
		this.setTitle(this.originalNames.length > 1 ? `${this.originalNames.length} PDFs verarbeiten` : "PDF verarbeiten");
		contentEl.addClass("process-pdf-modal");
		const source = contentEl.createDiv({ cls: "process-pdf-source" });
		for (const n of this.originalNames) source.createDiv({ text: n });

		new Setting(contentEl).setName("Fach").addDropdown((d) => {
			d.addOption(AUTO, "Automatisch erkennen");
			for (const s of this.subjects) d.addOption(key(s), `${s.semester} · ${s.name}`);
			d.addOption(NEW, "Neues Fach (in Hinweisen beschreiben)");
			d.setValue(this.subjectKey).onChange((v) => {
				this.subjectKey = v;
				this.mode = "new";
				this.appendTo = null;
				const s = this.subject();
				this.chapter = s ? String(nextChapterNumber(s)) : "";
				this.renderDynamic();
			});
		});

		this.dynamicEl = contentEl.createDiv();

		new Setting(contentEl)
			.setName("Hinweise")
			.setDesc("Optional, z.B. „Teil 2 der 5. Vorlesung“ oder Kürzel und Semester eines neuen Fachs.")
			.addTextArea((t) => {
				t.inputEl.rows = 3;
				t.onChange((v) => {
					this.notes = v;
				});
			});

		new Setting(contentEl)
			.addButton((b) => b.setButtonText("Abbrechen").onClick(() => this.close()))
			.addButton((b) =>
				b
					.setButtonText("In Warteschlange")
					.setCta()
					.onClick(() => this.submit()),
			);

		this.scope.register(["Mod"], "Enter", () => {
			this.submit();
			return false;
		});

		this.renderDynamic();
	}

	onClose(): void {
		this.contentEl.empty();
		if (!this.submitted) this.onDone(null);
	}

	private subject(): Subject | undefined {
		return this.subjects.find((s) => key(s) === this.subjectKey);
	}

	private renderDynamic(): void {
		this.dynamicEl.empty();
		const subject = this.subject();
		if (!subject) return;

		const chapters = listChapters(subject);

		new Setting(this.dynamicEl).setName("Art").addDropdown((d) => {
			d.addOption("new", "Neue Notiz");
			if (chapters.length) d.addOption("append", "An bestehende Notiz anhängen");
			d.setValue(this.mode).onChange((v) => {
				this.mode = v as "new" | "append";
				this.appendTo = this.mode === "append" ? chapters[chapters.length - 1] : null;
				this.renderDynamic();
			});
		});

		if (this.mode === "new") {
			new Setting(this.dynamicEl)
				.setName("Kapitelnummer")
				.setDesc(
					this.originalNames.length > 1
						? "Nummer der ersten PDF, jede weitere wird hochgezählt."
						: "Vorbelegt mit der nächsten freien Nummer.",
				)
				.addText((t) =>
					t.setValue(this.chapter).onChange((v) => {
						this.chapter = v.trim();
					}),
				);
		} else {
			new Setting(this.dynamicEl).setName("Notiz").addDropdown((d) => {
				for (const f of chapters) d.addOption(f.path, f.basename);
				d.setValue(this.appendTo?.path ?? "").onChange((v) => {
					this.appendTo = chapters.find((f) => f.path === v) ?? null;
				});
			});
		}
	}

	private buildContext(index: number): string {
		const parts: string[] = [];
		const subject = this.subject();
		if (subject) {
			const where = `Fach: ${subject.kuerzel} (${subject.folder.path}).`;
			if (this.mode === "append" && this.appendTo) {
				const n = chapterNumber(this.appendTo);
				parts.push(
					`${where} Keine neue Notiz anlegen, sondern an „${this.appendTo.path}“ ` +
						`als neue ${n}.X-Abschnitte anhängen.`,
				);
			} else {
				const start = parseInt(this.chapter, 10);
				const chapter = Number.isNaN(start) ? this.chapter : String(start + index);
				parts.push(`${where} Neue Notiz als Kapitel ${chapter || "(nächste freie Nummer)"}.`);
			}
		} else if (this.subjectKey === NEW) {
			parts.push("Neues Fach anlegen.");
		}
		const notes = this.notes.replace(/\s+/g, " ").trim();
		if (notes) parts.push(`Hinweise: ${notes}`);
		parts.push(UNATTENDED_HINT);
		return parts.join(" ");
	}

	private submit(): void {
		if (this.submitted) return;
		this.submitted = true;
		const subject = this.subject();
		const subjectLabel = subject?.kuerzel ?? (this.subjectKey === NEW ? "neues Fach" : "automatisch");
		this.onDone(
			this.pdfNames.map((pdfName, i) => ({ pdfName, context: this.buildContext(i), subjectLabel })),
		);
		this.close();
	}
}

function key(s: Subject): string {
	return s.folder.path;
}

/** Modal als Promise; ein Formular für alle übergebenen PDFs. */
export function askJobs(app: App, originalNames: string[]): Promise<JobRequest[] | null> {
	return new Promise((resolve) => new ProcessPdfModal(app, originalNames, resolve).open());
}

export interface Choice {
	text: string;
	value: string;
	cta?: boolean;
	warning?: boolean;
}

/** Einfacher Auswahldialog mit optionaler Dateiliste. Schließen ohne Auswahl = null. */
class ChoiceModal extends Modal {
	private chosen: string | null = null;

	constructor(
		app: App,
		private readonly title: string,
		private readonly lines: string[],
		private readonly list: string[],
		private readonly choices: Choice[],
		private readonly resolve: (v: string | null) => void,
	) {
		super(app);
	}

	onOpen(): void {
		this.setTitle(this.title);
		const { contentEl } = this;
		contentEl.addClass("process-pdf-modal");
		for (const l of this.lines) contentEl.createEl("p", { text: l });
		if (this.list.length) {
			const box = contentEl.createDiv({ cls: "process-pdf-filelist" });
			for (const f of this.list) box.createDiv({ text: f });
		}
		const setting = new Setting(contentEl);
		for (const c of this.choices) {
			setting.addButton((b) => {
				b.setButtonText(c.text).onClick(() => {
					this.chosen = c.value;
					this.close();
				});
				if (c.cta) b.setCta();
				if (c.warning) b.setWarning();
			});
		}
	}

	onClose(): void {
		this.contentEl.empty();
		this.resolve(this.chosen);
	}
}

export function choose(
	app: App,
	title: string,
	lines: string[],
	list: string[],
	choices: Choice[],
): Promise<string | null> {
	return new Promise((resolve) => new ChoiceModal(app, title, lines, list, choices, resolve).open());
}
