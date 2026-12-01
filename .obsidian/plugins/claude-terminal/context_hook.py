#!/usr/bin/env python3
"""Claude Code UserPromptSubmit hook: adds the active Obsidian note (and selection)
as context. The plugin keeps the state file at $CLAUDE_TERMINAL_CONTEXT up to date."""
import json
import os
import sys


def main():
    path = os.environ.get("CLAUDE_TERMINAL_CONTEXT")
    if not path:
        return
    try:
        with open(path, encoding="utf-8") as f:
            state = json.load(f)
    except (OSError, ValueError):
        return
    note = state.get("file")
    if not note:
        return

    parts = ['Obsidian: Der Nutzer hat gerade die Notiz "%s" geöffnet (absoluter Pfad: %s).'
             % (note, state.get("abs", note))]
    sel = state.get("selection")
    if sel and sel.get("text"):
        a, b = sel.get("fromLine"), sel.get("toLine")
        where = "Zeile %s" % a if a == b else "Zeilen %s–%s" % (a, b)
        trunc = " (gekürzt)" if sel.get("truncated") else ""
        parts.append("Markierter Text in %s%s:\n<selection>\n%s\n</selection>" % (where, trunc, sel["text"]))

    json.dump({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit",
                                      "additionalContext": "\n".join(parts)}}, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()
