/** Übersetzt rohe Fehlerausgaben in eine kurze, verständliche Ursache. */
const RULES: Array<[RegExp, string]> = [
	[/out of memory|MPS backend|CUDA out of memory|MemoryError|Cannot allocate memory/i, "Speicher voll – PDF in kleineren Seitenblöcken verarbeiten"],
	[/claude: (command )?not found|command not found: claude/i, "claude wurde nicht gefunden – Pfad in den Plugin-Einstellungen setzen"],
	[/marker_single: (command )?not found|command not found: marker_single/i, "marker_single wurde nicht gefunden – Marker-Installation prüfen"],
	[/usage limit|rate.?limit|429|overloaded|credit balance/i, "Nutzungs- oder Ratenlimit erreicht – später erneut versuchen"],
	[/not logged in|authentication|invalid api key|please run \/login|401/i, "Nicht bei Claude angemeldet – im Terminal `claude` starten und anmelden"],
	[/ENOSPC|No space left/i, "Kein Speicherplatz mehr auf dem Datenträger"],
	[/Permission denied|EACCES/i, "Zugriff verweigert – Dateiberechtigungen prüfen"],
	[/No such file or directory|ENOENT/i, "Datei nicht gefunden – PDF in marker/input/ vorhanden?"],
	[/Prozess wurde unerwartet beendet/i, "Prozess wurde unerwartet beendet (Abbruch von außen oder Absturz)"],
];

export function diagnose(text: string): string | undefined {
	for (const [re, msg] of RULES) if (re.test(text)) return msg;
	return undefined;
}
