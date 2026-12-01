import type { Snapshot } from "./git";

export type JobStatus = "queued" | "running" | "done" | "error" | "cancelled";

export interface Job {
	id: string;
	/** Dateiname in marker/input/ */
	pdfName: string;
	/** Kontext-String, der an /process-pdf übergeben wird */
	context: string;
	/** Anzeige, z.B. "CGCA" oder "automatisch" */
	subjectLabel: string;
	status: JobStatus;
	createdAt: number;
	startedAt?: number;
	finishedAt?: number;
	pid?: number;
	sessionId?: string;
	/** Laufender Schritt 1–4 */
	step: number;
	/** Letzte Tool-Aktivität */
	activity?: string;
	/** Vault-Pfad der fertigen Notiz */
	resultNote?: string;
	/** Schlusszusammenfassung von Claude */
	summary?: string;
	error?: string;
	costUsd?: number;
	/** Vault-Zustand beim Start, für „Änderungen zurücksetzen“ */
	snapshot?: Snapshot;
	reverted?: boolean;
}

export interface Settings {
	/** Leer = `claude` aus dem Shell-PATH */
	claudePath: string;
	/** Leer = Standardmodell */
	model: string;
	/** Zusätzliche CLI-Argumente, durch Leerzeichen getrennt */
	extraArgs: string;
	systemNotification: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
	claudePath: "",
	model: "",
	extraArgs: "",
	systemNotification: true,
};

export interface PluginData {
	settings: Settings;
	jobs: Job[];
}

export const STEP_LABELS = ["Marker", "Logos", "Integration", "Reformat"];
