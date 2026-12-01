import { App, TFile, TFolder } from "obsidian";

export interface Subject {
	semester: string; // "SEM3"
	name: string; // "🎬 CGCA"
	kuerzel: string; // "CGCA"
	folder: TFolder;
}

const CHAPTER_RE = /^(\d+)\.\s/;

/** Alle Fächer unter wiki/SEM{n}/ – erkannt an der Index-Datei mit gleichem Namen wie der Ordner. */
export function listSubjects(app: App): Subject[] {
	const wiki = app.vault.getAbstractFileByPath("wiki");
	if (!(wiki instanceof TFolder)) return [];

	const subjects: Subject[] = [];
	for (const sem of wiki.children) {
		if (!(sem instanceof TFolder) || !/^SEM\d+$/.test(sem.name)) continue;
		for (const folder of sem.children) {
			if (!(folder instanceof TFolder)) continue;
			const hasIndex = folder.children.some(
				(c) => c instanceof TFile && c.basename === folder.name,
			);
			if (!hasIndex) continue;
			const parts = folder.name.split(" ");
			subjects.push({
				semester: sem.name,
				name: folder.name,
				kuerzel: parts[parts.length - 1],
				folder,
			});
		}
	}
	// Neuestes Semester zuerst
	return subjects.sort(
		(a, b) =>
			semNumber(b.semester) - semNumber(a.semester) ||
			a.kuerzel.localeCompare(b.kuerzel),
	);
}

function semNumber(sem: string): number {
	return parseInt(sem.replace("SEM", ""), 10);
}

/** Nummerierte Notizen direkt im Fachordner, aufsteigend. */
export function listChapters(subject: Subject): TFile[] {
	return subject.folder.children
		.filter((c): c is TFile => c instanceof TFile && c.extension === "md")
		.filter((f) => CHAPTER_RE.test(f.basename))
		.sort((a, b) => chapterNumber(a) - chapterNumber(b));
}

export function chapterNumber(file: TFile): number {
	const m = file.basename.match(CHAPTER_RE);
	return m ? parseInt(m[1], 10) : 0;
}

export function nextChapterNumber(subject: Subject): number {
	const chapters = listChapters(subject);
	return chapters.length ? chapterNumber(chapters[chapters.length - 1]) + 1 : 1;
}

/** Dateiname für marker/input: ohne Leerzeichen und Sonderzeichen, mit .pdf-Endung. */
export function sanitizePdfName(name: string): string {
	const base = name.replace(/\.pdf$/i, "");
	const clean = base
		.normalize("NFC")
		.replace(/\s+/g, "_")
		.replace(/[^\p{L}\p{N}_.-]/gu, "")
		.replace(/_+/g, "_")
		.replace(/^[_.-]+|[_.-]+$/g, "");
	return `${clean || "dokument"}.pdf`;
}
