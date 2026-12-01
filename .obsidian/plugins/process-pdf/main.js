"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ProcessPdfPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian4 = require("obsidian");
var fs3 = __toESM(require("fs"));
var path3 = __toESM(require("path"));

// src/git.ts
var import_child_process = require("child_process");
var fs = __toESM(require("fs"));
var path = __toESM(require("path"));
var IGNORED_PREFIXES = [".obsidian/", "marker/input/"];
function git(base, args) {
  return (0, import_child_process.execFileSync)("git", args, { cwd: base, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
}
function ignored(p) {
  return IGNORED_PREFIXES.some((x) => p.startsWith(x));
}
function fingerprint(base, rel) {
  try {
    const st = fs.statSync(path.join(base, rel));
    return `${st.size}:${Math.round(st.mtimeMs)}`;
  } catch {
    return "gone";
  }
}
function statusPaths(base) {
  const out = git(base, ["status", "--porcelain", "-z", "-uall"]);
  const parts = out.split("\0");
  const paths = [];
  for (let i = 0; i < parts.length; i++) {
    const entry = parts[i];
    if (entry.length < 4) continue;
    const xy = entry.slice(0, 2);
    paths.push(entry.slice(3));
    if (xy.includes("R") || xy.includes("C")) i++;
  }
  return paths.filter((p) => !ignored(p));
}
function takeSnapshot(base) {
  try {
    const head = git(base, ["rev-parse", "HEAD"]).trim();
    const dirty = {};
    for (const p of statusPaths(base)) dirty[p] = fingerprint(base, p);
    return { head, dirty };
  } catch {
    return void 0;
  }
}
function existsInCommit(base, head, rel) {
  try {
    (0, import_child_process.execFileSync)("git", ["cat-file", "-e", `${head}:${rel}`], { cwd: base, stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}
function planRevert(base, snap) {
  const plan = { reset: false, restore: [], remove: [], skipped: [] };
  const files = new Set(statusPaths(base));
  const head = git(base, ["rev-parse", "HEAD"]).trim();
  if (head !== snap.head) {
    let isAncestor = true;
    try {
      (0, import_child_process.execFileSync)("git", ["merge-base", "--is-ancestor", snap.head, head], { cwd: base, stdio: "ignore" });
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
    if (before !== void 0) {
      if (before !== fingerprint(base, p)) plan.skipped.push(p);
      continue;
    }
    (existsInCommit(base, snap.head, p) ? plan.restore : plan.remove).push(p);
  }
  return plan;
}
function applyRevert(base, snap, plan) {
  if (plan.reset) git(base, ["reset", "--mixed", "-q", snap.head]);
  for (const p of plan.restore) git(base, ["checkout", "--", p]);
  for (const p of plan.remove) {
    try {
      git(base, ["rm", "-f", "-q", "--cached", "--ignore-unmatch", "--", p]);
    } catch {
    }
    fs.rmSync(path.join(base, p), { force: true });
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

// src/modal.ts
var import_obsidian2 = require("obsidian");

// src/vault-info.ts
var import_obsidian = require("obsidian");
var CHAPTER_RE = /^(\d+)\.\s/;
function listSubjects(app) {
  const wiki = app.vault.getAbstractFileByPath("wiki");
  if (!(wiki instanceof import_obsidian.TFolder)) return [];
  const subjects = [];
  for (const sem of wiki.children) {
    if (!(sem instanceof import_obsidian.TFolder) || !/^SEM\d+$/.test(sem.name)) continue;
    for (const folder of sem.children) {
      if (!(folder instanceof import_obsidian.TFolder)) continue;
      const hasIndex = folder.children.some(
        (c) => c instanceof import_obsidian.TFile && c.basename === folder.name
      );
      if (!hasIndex) continue;
      const parts = folder.name.split(" ");
      subjects.push({
        semester: sem.name,
        name: folder.name,
        kuerzel: parts[parts.length - 1],
        folder
      });
    }
  }
  return subjects.sort(
    (a, b) => semNumber(b.semester) - semNumber(a.semester) || a.kuerzel.localeCompare(b.kuerzel)
  );
}
function semNumber(sem) {
  return parseInt(sem.replace("SEM", ""), 10);
}
function listChapters(subject) {
  return subject.folder.children.filter((c) => c instanceof import_obsidian.TFile && c.extension === "md").filter((f) => CHAPTER_RE.test(f.basename)).sort((a, b) => chapterNumber(a) - chapterNumber(b));
}
function chapterNumber(file) {
  const m = file.basename.match(CHAPTER_RE);
  return m ? parseInt(m[1], 10) : 0;
}
function nextChapterNumber(subject) {
  const chapters = listChapters(subject);
  return chapters.length ? chapterNumber(chapters[chapters.length - 1]) + 1 : 1;
}
function sanitizePdfName(name) {
  const base = name.replace(/\.pdf$/i, "");
  const clean = base.normalize("NFC").replace(/\s+/g, "_").replace(/[^\p{L}\p{N}_.-]/gu, "").replace(/_+/g, "_").replace(/^[_.-]+|[_.-]+$/g, "");
  return `${clean || "dokument"}.pdf`;
}

// src/modal.ts
var AUTO = "__auto";
var NEW = "__new";
var UNATTENDED_HINT = "Unbeaufsichtigter Lauf \xFCber das Obsidian-Plugin: keine R\xFCckfragen stellen, bei Unklarheiten selbst sinnvoll entscheiden und das in der Zusammenfassung nennen.";
var ProcessPdfModal = class extends import_obsidian2.Modal {
  constructor(app, originalNames, onDone) {
    super(app);
    this.originalNames = originalNames;
    this.onDone = onDone;
    this.subjectKey = AUTO;
    this.mode = "new";
    this.chapter = "";
    this.appendTo = null;
    this.notes = "";
    this.submitted = false;
    this.subjects = listSubjects(app);
    this.pdfNames = originalNames.map(sanitizePdfName);
  }
  onOpen() {
    const { contentEl } = this;
    this.setTitle(this.originalNames.length > 1 ? `${this.originalNames.length} PDFs verarbeiten` : "PDF verarbeiten");
    contentEl.addClass("process-pdf-modal");
    const source = contentEl.createDiv({ cls: "process-pdf-source" });
    for (const n of this.originalNames) source.createDiv({ text: n });
    new import_obsidian2.Setting(contentEl).setName("Fach").addDropdown((d) => {
      d.addOption(AUTO, "Automatisch erkennen");
      for (const s of this.subjects) d.addOption(key(s), `${s.semester} \xB7 ${s.name}`);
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
    new import_obsidian2.Setting(contentEl).setName("Hinweise").setDesc("Optional, z.B. \u201ETeil 2 der 5. Vorlesung\u201C oder K\xFCrzel und Semester eines neuen Fachs.").addTextArea((t) => {
      t.inputEl.rows = 3;
      t.onChange((v) => {
        this.notes = v;
      });
    });
    new import_obsidian2.Setting(contentEl).addButton((b) => b.setButtonText("Abbrechen").onClick(() => this.close())).addButton(
      (b) => b.setButtonText("In Warteschlange").setCta().onClick(() => this.submit())
    );
    this.scope.register(["Mod"], "Enter", () => {
      this.submit();
      return false;
    });
    this.renderDynamic();
  }
  onClose() {
    this.contentEl.empty();
    if (!this.submitted) this.onDone(null);
  }
  subject() {
    return this.subjects.find((s) => key(s) === this.subjectKey);
  }
  renderDynamic() {
    this.dynamicEl.empty();
    const subject = this.subject();
    if (!subject) return;
    const chapters = listChapters(subject);
    new import_obsidian2.Setting(this.dynamicEl).setName("Art").addDropdown((d) => {
      d.addOption("new", "Neue Notiz");
      if (chapters.length) d.addOption("append", "An bestehende Notiz anh\xE4ngen");
      d.setValue(this.mode).onChange((v) => {
        this.mode = v;
        this.appendTo = this.mode === "append" ? chapters[chapters.length - 1] : null;
        this.renderDynamic();
      });
    });
    if (this.mode === "new") {
      new import_obsidian2.Setting(this.dynamicEl).setName("Kapitelnummer").setDesc(
        this.originalNames.length > 1 ? "Nummer der ersten PDF, jede weitere wird hochgez\xE4hlt." : "Vorbelegt mit der n\xE4chsten freien Nummer."
      ).addText(
        (t) => t.setValue(this.chapter).onChange((v) => {
          this.chapter = v.trim();
        })
      );
    } else {
      new import_obsidian2.Setting(this.dynamicEl).setName("Notiz").addDropdown((d) => {
        for (const f of chapters) d.addOption(f.path, f.basename);
        d.setValue(this.appendTo?.path ?? "").onChange((v) => {
          this.appendTo = chapters.find((f) => f.path === v) ?? null;
        });
      });
    }
  }
  buildContext(index) {
    const parts = [];
    const subject = this.subject();
    if (subject) {
      const where = `Fach: ${subject.kuerzel} (${subject.folder.path}).`;
      if (this.mode === "append" && this.appendTo) {
        const n = chapterNumber(this.appendTo);
        parts.push(
          `${where} Keine neue Notiz anlegen, sondern an \u201E${this.appendTo.path}\u201C als neue ${n}.X-Abschnitte anh\xE4ngen.`
        );
      } else {
        const start = parseInt(this.chapter, 10);
        const chapter = Number.isNaN(start) ? this.chapter : String(start + index);
        parts.push(`${where} Neue Notiz als Kapitel ${chapter || "(n\xE4chste freie Nummer)"}.`);
      }
    } else if (this.subjectKey === NEW) {
      parts.push("Neues Fach anlegen.");
    }
    const notes = this.notes.replace(/\s+/g, " ").trim();
    if (notes) parts.push(`Hinweise: ${notes}`);
    parts.push(UNATTENDED_HINT);
    return parts.join(" ");
  }
  submit() {
    if (this.submitted) return;
    this.submitted = true;
    const subject = this.subject();
    const subjectLabel = subject?.kuerzel ?? (this.subjectKey === NEW ? "neues Fach" : "automatisch");
    this.onDone(
      this.pdfNames.map((pdfName, i) => ({ pdfName, context: this.buildContext(i), subjectLabel }))
    );
    this.close();
  }
};
function key(s) {
  return s.folder.path;
}
function askJobs(app, originalNames) {
  return new Promise((resolve) => new ProcessPdfModal(app, originalNames, resolve).open());
}
var ChoiceModal = class extends import_obsidian2.Modal {
  constructor(app, title, lines, list, choices, resolve) {
    super(app);
    this.title = title;
    this.lines = lines;
    this.list = list;
    this.choices = choices;
    this.resolve = resolve;
    this.chosen = null;
  }
  onOpen() {
    this.setTitle(this.title);
    const { contentEl } = this;
    contentEl.addClass("process-pdf-modal");
    for (const l of this.lines) contentEl.createEl("p", { text: l });
    if (this.list.length) {
      const box = contentEl.createDiv({ cls: "process-pdf-filelist" });
      for (const f of this.list) box.createDiv({ text: f });
    }
    const setting = new import_obsidian2.Setting(contentEl);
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
  onClose() {
    this.contentEl.empty();
    this.resolve(this.chosen);
  }
};
function choose(app, title, lines, list, choices) {
  return new Promise((resolve) => new ChoiceModal(app, title, lines, list, choices, resolve).open());
}

// src/runner.ts
var import_child_process2 = require("child_process");
var fs2 = __toESM(require("fs"));
var path2 = __toESM(require("path"));

// src/diagnose.ts
var RULES = [
  [/out of memory|MPS backend|CUDA out of memory|MemoryError|Cannot allocate memory/i, "Speicher voll \u2013 PDF in kleineren Seitenbl\xF6cken verarbeiten"],
  [/claude: (command )?not found|command not found: claude/i, "claude wurde nicht gefunden \u2013 Pfad in den Plugin-Einstellungen setzen"],
  [/marker_single: (command )?not found|command not found: marker_single/i, "marker_single wurde nicht gefunden \u2013 Marker-Installation pr\xFCfen"],
  [/usage limit|rate.?limit|429|overloaded|credit balance/i, "Nutzungs- oder Ratenlimit erreicht \u2013 sp\xE4ter erneut versuchen"],
  [/not logged in|authentication|invalid api key|please run \/login|401/i, "Nicht bei Claude angemeldet \u2013 im Terminal `claude` starten und anmelden"],
  [/ENOSPC|No space left/i, "Kein Speicherplatz mehr auf dem Datentr\xE4ger"],
  [/Permission denied|EACCES/i, "Zugriff verweigert \u2013 Dateiberechtigungen pr\xFCfen"],
  [/No such file or directory|ENOENT/i, "Datei nicht gefunden \u2013 PDF in marker/input/ vorhanden?"],
  [/Prozess wurde unerwartet beendet/i, "Prozess wurde unerwartet beendet (Abbruch von au\xDFen oder Absturz)"]
];
function diagnose(text) {
  for (const [re, msg] of RULES) if (re.test(text)) return msg;
  return void 0;
}

// src/types.ts
var DEFAULT_SETTINGS = {
  claudePath: "",
  model: "",
  extraArgs: "",
  systemNotification: true
};
var STEP_LABELS = ["Marker", "Logos", "Integration", "Reformat"];

// src/runner.ts
var POLL_MS = 1e3;
function sq(s) {
  return `'${s.replace(/'/g, `'\\''`)}'`;
}
function truncate(s, n) {
  const line = s.replace(/\s+/g, " ").trim();
  return line.length > n ? line.slice(0, n - 1) + "\u2026" : line;
}
var JobRun = class {
  constructor(job, vaultBase, runDir, cb) {
    this.job = job;
    this.vaultBase = vaultBase;
    this.runDir = runDir;
    this.cb = cb;
    this.offset = 0;
    this.buffer = "";
    this.timer = null;
    this.resultIsError = false;
    this.deadTicks = 0;
    this.finished = false;
  }
  file(ext) {
    return path2.join(this.runDir, `${this.job.id}.${ext}`);
  }
  /** Lesbares Protokoll (für „Log öffnen“). */
  log(line) {
    const t = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8);
    try {
      fs2.appendFileSync(this.file("log"), `[${t}] ${line}
`);
    } catch {
    }
  }
  start(settings) {
    fs2.mkdirSync(this.runDir, { recursive: true });
    const job = this.job;
    const prompt = `/process-pdf ${job.pdfName}${job.context ? " " + job.context : ""}`;
    const args = [
      "-p",
      prompt,
      "--output-format",
      "stream-json",
      "--verbose",
      "--permission-mode",
      "bypassPermissions"
    ];
    if (settings.model.trim()) args.push("--model", settings.model.trim());
    args.push(...settings.extraArgs.split(/\s+/).filter(Boolean));
    const claude = settings.claudePath.trim() || "claude";
    const script = `cd ${sq(this.vaultBase)} && ${[claude, ...args].map(sq).join(" ")} > ${sq(this.file("jsonl"))} 2> ${sq(this.file("err"))} < /dev/null; echo $? > ${sq(this.file("exit"))}`;
    const env = { ...process.env };
    delete env.CLAUDECODE;
    delete env.CLAUDE_CODE_ENTRYPOINT;
    const child = (0, import_child_process2.spawn)("/bin/zsh", ["-lic", script], {
      detached: true,
      stdio: "ignore",
      env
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
  attach() {
    fs2.rmSync(this.file("log"), { force: true });
    this.offset = 0;
    this.buffer = "";
    this.tick();
    this.timer = window.setInterval(() => this.tick(), POLL_MS);
  }
  /** Nur das Mitlesen beenden, der Prozess läuft weiter. */
  detach() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
  }
  cancel() {
    if (this.job.pid) {
      try {
        process.kill(-this.job.pid, "SIGTERM");
      } catch {
      }
    }
    this.job.status = "cancelled";
    this.finish();
  }
  tick() {
    if (this.finished) return;
    this.readNew();
    const exitFile = this.file("exit");
    if (fs2.existsSync(exitFile)) {
      this.readNew();
      const code = parseInt(fs2.readFileSync(exitFile, "utf8").trim(), 10);
      this.complete(code);
      return;
    }
    if (!this.isAlive()) {
      if (++this.deadTicks >= 3) this.fail("Prozess wurde unerwartet beendet.");
    }
  }
  isAlive() {
    if (!this.job.pid) return false;
    try {
      process.kill(this.job.pid, 0);
      return true;
    } catch {
      return false;
    }
  }
  readNew() {
    const logFile = this.file("jsonl");
    let fd;
    try {
      fd = fs2.openSync(logFile, "r");
    } catch {
      return;
    }
    try {
      const size = fs2.fstatSync(fd).size;
      if (size <= this.offset) return;
      const chunk = Buffer.alloc(size - this.offset);
      fs2.readSync(fd, chunk, 0, chunk.length, this.offset);
      this.offset = size;
      this.buffer += chunk.toString("utf8");
    } finally {
      fs2.closeSync(fd);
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
      }
    }
    if (changed) this.cb.onUpdate();
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  handle(ev) {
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
          this.log(`Claude: ${block.text.trim().slice(0, 2e3)}`);
        } else if (block.type === "tool_use") {
          this.toolHint(block.name, block.input ?? {}, nested);
          job.activity = (nested ? "\u21B3 " : "") + describeTool(block.name, block.input ?? {});
          this.log(job.activity);
        }
      }
      return;
    }
    if (ev.type === "result") {
      job.summary = typeof ev.result === "string" ? ev.result : void 0;
      this.log(`Ergebnis (${ev.subtype}): ${job.summary ?? ""}`);
      job.costUsd = ev.total_cost_usd;
      this.resultIsError = !!ev.is_error || ev.subtype !== "success";
      job.resultNote = extractNote(job.summary) ?? this.lastWikiWrite;
    }
  }
  parseSteps(text) {
    for (const m of text.matchAll(/Schritt\s*(\d)\s*\/\s*4\s*abgeschlossen/g)) {
      this.bumpStep(Math.min(parseInt(m[1], 10) + 1, 4));
    }
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  toolHint(name, input, nested) {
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
  bumpStep(step) {
    if (step > this.job.step) this.job.step = step;
  }
  toVaultPath(p) {
    if (!p) return void 0;
    if (!path2.isAbsolute(p)) return p;
    const rel = path2.relative(this.vaultBase, p);
    return rel.startsWith("..") ? void 0 : rel;
  }
  complete(code) {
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
  fail(message) {
    this.job.status = "error";
    this.job.error = this.describeError(this.stderrTail() || message);
    this.finish();
  }
  /** „Schritt 2 (Logos): Ursache“ – bekannte Fehler als Klartext, sonst gekürzte Rohmeldung. */
  describeError(raw) {
    const step = this.job.step;
    const where = step >= 1 ? `Schritt ${step} (${STEP_LABELS[step - 1]}): ` : "";
    const cause = diagnose(`${raw}
${this.stderrTail()}`) ?? truncate(raw, 300);
    this.log(`Fehler: ${where}${cause}`);
    return where + cause;
  }
  stderrFull() {
    try {
      return fs2.readFileSync(this.file("err"), "utf8").trim().slice(-4e3);
    } catch {
      return "";
    }
  }
  stderrTail() {
    try {
      const err = fs2.readFileSync(this.file("err"), "utf8").trim();
      return err ? truncate(err.slice(-600), 400) : "";
    } catch {
      return "";
    }
  }
  finish() {
    if (this.finished) return;
    this.finished = true;
    const err = this.stderrFull();
    if (err) this.log(`stderr:
${err}`);
    this.detach();
    this.job.finishedAt = Date.now();
    this.job.pid = void 0;
    this.cb.onFinish();
  }
};
function describeTool(name, input) {
  switch (name) {
    case "Bash":
      return `$ ${truncate(String(input.command ?? ""), 140)}`;
    case "Read":
    case "Write":
    case "Edit":
      return `${name} ${path2.basename(String(input.file_path ?? ""))}`;
    case "Skill":
      return `Skill ${input.skill ?? ""}`;
    case "Agent":
    case "Task":
      return `Agent: ${truncate(String(input.description ?? ""), 100)}`;
    default:
      return name;
  }
}
function extractNote(summary) {
  const m = summary?.match(/Wiki:\s*`?(wiki\/[^`\n]+?\.md)/);
  return m?.[1];
}

// src/view.ts
var import_obsidian3 = require("obsidian");
var VIEW_TYPE = "process-pdf-view";
var STATUS_TEXT = {
  queued: "Wartet",
  running: "L\xE4uft",
  done: "Fertig",
  error: "Fehler",
  cancelled: "Abgebrochen"
};
var ProcessPdfView = class extends import_obsidian3.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "PDF verarbeiten";
  }
  getIcon() {
    return "file-input";
  }
  async onOpen() {
    const root = this.contentEl;
    root.empty();
    root.addClass("process-pdf-view");
    const drop = root.createDiv({ cls: "process-pdf-drop" });
    (0, import_obsidian3.setIcon)(drop.createDiv({ cls: "process-pdf-drop-icon" }), "file-up");
    drop.createDiv({ text: "PDF hierher ziehen" });
    drop.createDiv({ cls: "process-pdf-drop-sub", text: "oder klicken zum Ausw\xE4hlen" });
    this.fileInput = root.createEl("input", {
      type: "file",
      attr: { accept: ".pdf,application/pdf", multiple: "" }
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
        (f) => f.name.toLowerCase().endsWith(".pdf")
      );
      void this.plugin.addExternalFiles(files);
    });
    this.listEl = root.createDiv({ cls: "process-pdf-list" });
    this.render();
    this.registerInterval(window.setInterval(() => this.updateTimes(), 1e3));
  }
  pickFiles() {
    this.fileInput?.click();
  }
  render() {
    if (!this.listEl) return;
    const list = this.listEl;
    const scrollTop = this.contentEl.scrollTop;
    list.empty();
    const jobs = [...this.plugin.data.jobs].reverse();
    if (!jobs.length) return;
    if (jobs.some((j) => isFinished(j))) {
      const bar = list.createDiv({ cls: "process-pdf-toolbar" });
      bar.createEl("button", { text: "Erledigte entfernen" }).onclick = () => this.plugin.clearFinished();
    }
    for (const job of jobs) this.renderJob(list, job);
    this.contentEl.scrollTop = scrollTop;
  }
  renderJob(parent, job) {
    const card = parent.createDiv({ cls: `process-pdf-job is-${job.status}` });
    const head = card.createDiv({ cls: "process-pdf-job-head" });
    head.createDiv({ cls: "process-pdf-job-title", text: job.pdfName });
    head.createDiv({ cls: "process-pdf-badge", text: STATUS_TEXT[job.status] });
    const meta = card.createDiv({ cls: "process-pdf-job-meta" });
    meta.createSpan({ text: job.subjectLabel });
    meta.createSpan({ cls: "process-pdf-time", attr: { "data-job": job.id }, text: elapsed(job) });
    if (job.costUsd !== void 0) meta.createSpan({ text: `$${job.costUsd.toFixed(2)}` });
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
      button(actions, "Notiz \xF6ffnen", "file-text", () => this.plugin.openNote(job), true);
    }
    if (job.status === "running" || job.status === "queued") {
      button(actions, "Abbrechen", "x", () => this.plugin.cancelJob(job));
    }
    if (job.status === "error" || job.status === "cancelled") {
      button(actions, "Erneut", "rotate-ccw", () => void this.plugin.retryJob(job));
    }
    if (this.plugin.canRevert(job)) {
      button(actions, "\xC4nderungen zur\xFCcksetzen", "undo-2", () => void this.plugin.revertJob(job));
    }
    if (job.status === "error") {
      button(actions, "Log \xF6ffnen", "scroll-text", () => void this.plugin.openLog(job));
    }
    if (job.sessionId && isFinished(job)) {
      button(actions, "Session-ID kopieren", "copy", () => this.plugin.copySession(job));
    }
    if (isFinished(job)) {
      button(actions, "Entfernen", "trash-2", () => this.plugin.removeJob(job));
    }
  }
  updateTimes() {
    if (!this.listEl) return;
    for (const job of this.plugin.data.jobs) {
      if (job.status !== "running") continue;
      const el = this.listEl.querySelector(`.process-pdf-time[data-job="${job.id}"]`);
      if (el) el.textContent = elapsed(job);
    }
  }
};
function isFinished(job) {
  return job.status === "done" || job.status === "error" || job.status === "cancelled";
}
function button(parent, text, icon, onClick, cta = false) {
  const b = parent.createEl("button", { cls: cta ? "mod-cta" : "" });
  (0, import_obsidian3.setIcon)(b.createSpan({ cls: "process-pdf-btn-icon" }), icon);
  b.createSpan({ text });
  b.onclick = onClick;
}
function elapsed(job) {
  if (!job.startedAt) return "wartet";
  const ms = (job.finishedAt ?? Date.now()) - job.startedAt;
  const s = Math.floor(ms / 1e3);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  const pad = (n) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m % 60)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}

// src/main.ts
var INPUT_DIR = "marker/input";
var ProcessPdfPlugin = class extends import_obsidian4.Plugin {
  constructor() {
    super(...arguments);
    this.runs = /* @__PURE__ */ new Map();
    this.vaultBase = "";
    /** Nach einem Abbruch pausiert die Warteschlange, bis über das Zurücksetzen entschieden ist. */
    this.holdQueue = false;
    this.saveSoon = (0, import_obsidian4.debounce)(() => void this.saveData(this.data), 1e3, true);
  }
  async onload() {
    const adapter = this.app.vault.adapter;
    if (!(adapter instanceof import_obsidian4.FileSystemAdapter)) {
      new import_obsidian4.Notice("Process PDF funktioniert nur in der Desktop-App.");
      return;
    }
    this.vaultBase = adapter.getBasePath();
    const loaded = await this.loadData();
    this.data = {
      settings: { ...DEFAULT_SETTINGS, ...loaded?.settings },
      jobs: loaded?.jobs ?? []
    };
    this.registerView(VIEW_TYPE, (leaf) => new ProcessPdfView(leaf, this));
    this.addRibbonIcon("file-input", "PDF verarbeiten", () => void this.activateView());
    this.addCommand({
      id: "open-view",
      name: "\xDCbersicht \xF6ffnen",
      callback: () => void this.activateView()
    });
    this.addCommand({
      id: "pick-pdf",
      name: "PDF ausw\xE4hlen und verarbeiten",
      callback: async () => (await this.activateView())?.pickFiles()
    });
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (!(file instanceof import_obsidian4.TFile) || file.extension !== "pdf") return;
        menu.addItem(
          (item) => item.setTitle("Mit process-pdf verarbeiten").setIcon("file-input").onClick(() => void this.addVaultFile(file))
        );
      })
    );
    this.addSettingTab(new ProcessPdfSettingTab(this.app, this));
    this.app.workspace.onLayoutReady(() => this.resume());
  }
  onunload() {
    for (const run of this.runs.values()) run.detach();
    void this.saveData(this.data);
  }
  // ---------- Ansicht ----------
  async activateView() {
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
  refresh() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) {
      if (leaf.view instanceof ProcessPdfView) leaf.view.render();
    }
  }
  changed() {
    this.saveSoon();
    this.refresh();
  }
  // ---------- PDFs annehmen ----------
  async addExternalFiles(files) {
    if (!files.length) return;
    const reqs = await askJobs(this.app, files.map((f) => f.name));
    if (!reqs) return;
    for (const [i, req] of reqs.entries()) {
      try {
        const data = Buffer.from(await files[i].arrayBuffer());
        req.pdfName = this.writeInput(req.pdfName, data);
        this.enqueue(req);
      } catch (e) {
        new import_obsidian4.Notice(`PDF konnte nicht kopiert werden: ${e.message}`);
      }
    }
  }
  async addVaultFile(file) {
    const reqs = await askJobs(this.app, [file.name]);
    if (!reqs) return;
    try {
      const data = fs3.readFileSync(path3.join(this.vaultBase, file.path));
      reqs[0].pdfName = this.writeInput(reqs[0].pdfName, data);
      this.enqueue(reqs[0]);
    } catch (e) {
      new import_obsidian4.Notice(`PDF konnte nicht kopiert werden: ${e.message}`);
    }
  }
  /** Schreibt die PDF nach marker/input/. Gleicher Inhalt → wiederverwenden, sonst eindeutiger Name. */
  writeInput(name, data) {
    const dir = path3.join(this.vaultBase, INPUT_DIR);
    fs3.mkdirSync(dir, { recursive: true });
    const stem = name.replace(/\.pdf$/i, "");
    for (let i = 1; ; i++) {
      const candidate = i === 1 ? `${stem}.pdf` : `${stem}_${i}.pdf`;
      const target = path3.join(dir, candidate);
      if (!fs3.existsSync(target)) {
        fs3.writeFileSync(target, data);
        return candidate;
      }
      if (fs3.readFileSync(target).equals(data)) return candidate;
    }
  }
  // ---------- Warteschlange ----------
  enqueue(req) {
    this.data.jobs.push({
      id: newId(),
      ...req,
      status: "queued",
      step: 0,
      createdAt: Date.now()
    });
    this.changed();
    void this.activateView();
    this.processQueue();
  }
  runDir() {
    return path3.join(this.vaultBase, this.manifest.dir ?? ".obsidian/plugins/process-pdf", "runs");
  }
  newRun(job) {
    const run = new JobRun(job, this.vaultBase, this.runDir(), {
      onUpdate: () => this.changed(),
      onFinish: () => {
        this.notify(job);
        this.changed();
        this.processQueue();
      }
    });
    this.runs.set(job.id, run);
    return run;
  }
  /** Startet den nächsten wartenden Job, falls gerade keiner läuft (Skill verlangt sequenziell). */
  processQueue() {
    if (this.holdQueue || this.data.jobs.some((j) => j.status === "running")) return;
    const next = this.data.jobs.find((j) => j.status === "queued");
    if (!next) return;
    next.snapshot = takeSnapshot(this.vaultBase);
    next.reverted = false;
    this.newRun(next).start(this.data.settings);
    this.changed();
  }
  /** Nach dem Laden: laufende Pipelines wieder anhängen, dann Warteschlange fortsetzen. */
  resume() {
    for (const job of this.data.jobs) {
      if (job.status === "running") this.newRun(job).attach();
    }
    this.processQueue();
    this.refresh();
  }
  cancelJob(job) {
    if (job.status === "queued") {
      job.status = "cancelled";
      job.finishedAt = Date.now();
      this.changed();
      return;
    }
    if (!confirm(`Pipeline f\xFCr \u201E${job.pdfName}\u201C abbrechen?`)) return;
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
  canRevert(job) {
    if (!job.snapshot || job.reverted) return false;
    if (job.status !== "error" && job.status !== "cancelled") return false;
    return !this.data.jobs.some((j) => j !== job && (j.startedAt ?? 0) >= (job.startedAt ?? 0) && j.status !== "queued");
  }
  /**
   * Zeigt, was der Lauf verändert hat, und fragt nach.
   * Liefert "revert", wenn zurückgesetzt wurde, sonst die gewählte Alternative (oder null).
   */
  async offerRevert(job, alternatives) {
    if (!job.snapshot) return alternatives[0]?.value ?? null;
    let plan;
    try {
      plan = planRevert(this.vaultBase, job.snapshot);
    } catch (e) {
      new import_obsidian4.Notice(`\xC4nderungen konnten nicht ermittelt werden: ${e.message}`);
      return alternatives[0]?.value ?? null;
    }
    if (!plan.restore.length && !plan.remove.length && !plan.reset) {
      job.snapshot = void 0;
      this.changed();
      return alternatives[0]?.value ?? null;
    }
    const lines = [
      `Der Lauf f\xFCr \u201E${job.pdfName}\u201C hat ${plan.restore.length + plan.remove.length} Dateien ver\xE4ndert.`,
      "Beim Zur\xFCcksetzen werden ge\xE4nderte Dateien wiederhergestellt und neu angelegte gel\xF6scht." + (plan.reset ? " Commits dieses Laufs werden r\xFCckg\xE4ngig gemacht (\xC4nderungen bleiben nicht erhalten)." : "")
    ];
    if (plan.skipped.length) {
      lines.push(`${plan.skipped.length} Datei(en) hattest du schon vorher ge\xE4ndert \u2013 sie bleiben unber\xFChrt.`);
    }
    const list = [
      ...plan.restore.map((f) => `wiederherstellen  ${f}`),
      ...plan.remove.map((f) => `l\xF6schen  ${f}`)
    ];
    const choice = await choose(this.app, "\xC4nderungen zur\xFCcksetzen?", lines, list, [
      ...alternatives,
      { text: "Zur\xFCcksetzen", value: "revert", warning: true }
    ]);
    if (choice !== "revert") return choice;
    try {
      applyRevert(this.vaultBase, job.snapshot, plan);
      job.snapshot = void 0;
      job.reverted = true;
      this.changed();
      new import_obsidian4.Notice(`${plan.restore.length + plan.remove.length} Dateien zur\xFCckgesetzt.`);
      return "revert";
    } catch (e) {
      new import_obsidian4.Notice(`Zur\xFCcksetzen fehlgeschlagen: ${e.message}`, 1e4);
      return null;
    }
  }
  async revertJob(job) {
    await this.offerRevert(job, [{ text: "Abbrechen", value: "cancel" }]);
  }
  /** Vor einem Neustart: halb fertige Änderungen des fehlgeschlagenen Laufs anbieten zurückzusetzen. */
  async retryJob(job) {
    if (this.canRevert(job)) {
      const result = await this.offerRevert(job, [
        { text: "Abbrechen", value: "cancel" },
        { text: "Ohne Zur\xFCcksetzen starten", value: "keep" }
      ]);
      if (result === "cancel" || result === null) return;
    }
    this.restart(job);
  }
  restart(job) {
    this.forget(job);
    Object.assign(job, {
      id: newId(),
      status: "queued",
      step: 0,
      createdAt: Date.now(),
      startedAt: void 0,
      finishedAt: void 0,
      pid: void 0,
      sessionId: void 0,
      activity: void 0,
      resultNote: void 0,
      summary: void 0,
      error: void 0,
      costUsd: void 0,
      snapshot: void 0,
      reverted: void 0
    });
    this.data.jobs = [...this.data.jobs.filter((j) => j !== job), job];
    this.changed();
    this.processQueue();
  }
  removeJob(job) {
    this.forget(job);
    this.data.jobs = this.data.jobs.filter((j) => j !== job);
    this.deleteInputIfUnused(job.pdfName);
    this.changed();
  }
  clearFinished() {
    for (const job of this.data.jobs) {
      if (job.status !== "queued" && job.status !== "running") this.forget(job);
    }
    const removed = this.data.jobs.filter((j) => j.status !== "queued" && j.status !== "running");
    this.data.jobs = this.data.jobs.filter((j) => j.status === "queued" || j.status === "running");
    for (const job of removed) this.deleteInputIfUnused(job.pdfName);
    this.changed();
  }
  /** Löscht die PDF aus marker/input/, sofern kein verbleibender Job sie noch braucht. */
  deleteInputIfUnused(pdfName) {
    if (this.data.jobs.some((j) => j.pdfName === pdfName)) return;
    fs3.rmSync(path3.join(this.vaultBase, INPUT_DIR, pdfName), { force: true });
  }
  /** Lauf-Dateien und Caches eines Jobs entfernen. */
  forget(job) {
    this.runs.delete(job.id);
    for (const ext of ["jsonl", "err", "exit", "log"]) {
      fs3.rmSync(path3.join(this.runDir(), `${job.id}.${ext}`), { force: true });
    }
  }
  // ---------- Ergebnisse ----------
  async openNote(job) {
    const file = job.resultNote && this.app.vault.getAbstractFileByPath(job.resultNote);
    if (file instanceof import_obsidian4.TFile) {
      await this.app.workspace.getLeaf(true).openFile(file);
    } else {
      new import_obsidian4.Notice(`Notiz nicht gefunden: ${job.resultNote ?? "\u2013"}`);
    }
  }
  /** Lesbares Protokoll eines Laufs im Standardprogramm öffnen. */
  async openLog(job) {
    const file = path3.join(this.runDir(), `${job.id}.log`);
    if (!fs3.existsSync(file)) {
      new import_obsidian4.Notice("F\xFCr diesen Lauf gibt es kein Protokoll.");
      return;
    }
    const { shell } = window.require("electron");
    const err = await shell.openPath(file);
    if (err) shell.showItemInFolder(file);
  }
  async copySession(job) {
    await navigator.clipboard.writeText(`claude --resume ${job.sessionId}`);
    new import_obsidian4.Notice("Befehl zum Fortsetzen kopiert.");
  }
  notify(job) {
    const text = job.status === "done" ? `\u2713 ${job.pdfName} verarbeitet` : job.status === "cancelled" ? `${job.pdfName} abgebrochen` : `\u2717 ${job.pdfName}: Fehler`;
    new import_obsidian4.Notice(text, 8e3);
    if (this.data.settings.systemNotification && job.status !== "cancelled") {
      new Notification("Process PDF", { body: job.resultNote ?? text });
    }
  }
};
function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
var ProcessPdfSettingTab = class extends import_obsidian4.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const s = this.plugin.data.settings;
    const save = () => void this.plugin.saveData(this.plugin.data);
    containerEl.empty();
    new import_obsidian4.Setting(containerEl).setName("Pfad zu claude").setDesc("Leer lassen, um claude aus dem PATH der Login-Shell zu verwenden.").addText(
      (t) => t.setPlaceholder("claude").setValue(s.claudePath).onChange((v) => {
        s.claudePath = v;
        save();
      })
    );
    new import_obsidian4.Setting(containerEl).setName("Modell").setDesc("Optional, z.B. opus oder sonnet. Leer = Standard aus Claude Code.").addText(
      (t) => t.setValue(s.model).onChange((v) => {
        s.model = v;
        save();
      })
    );
    new import_obsidian4.Setting(containerEl).setName("Zus\xE4tzliche Argumente").setDesc("Werden an claude -p angeh\xE4ngt, durch Leerzeichen getrennt.").addText(
      (t) => t.setValue(s.extraArgs).onChange((v) => {
        s.extraArgs = v;
        save();
      })
    );
    new import_obsidian4.Setting(containerEl).setName("Systembenachrichtigung").setDesc("macOS-Benachrichtigung, wenn eine Pipeline fertig ist.").addToggle(
      (t) => t.setValue(s.systemNotification).onChange((v) => {
        s.systemNotification = v;
        save();
      })
    );
  }
};
