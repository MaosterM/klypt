---
description: "Deep review of my current changes against AGENTS.md and the review checklist"
agent: "agent"
---

Review my current uncommitted changes, or the branch diff against `main` if there are none. Use `git diff` and `git diff main...HEAD` if you can run them. Do not edit any files.

Follow `.github/instructions/code-review.instructions.md` and every language file in `.github/instructions/` that matches a changed path. Read the code around each change, including callers and the CSS each changed class relies on.

Report in this shape:

1. **Must fix before merge**: one line per finding with file and line, what breaks and for whom, then the fix as code if it's short.
2. **Suggestions**: same shape, ranked by impact.
3. **Not verified**: anything you couldn't check from the code (real-device feel, contrast over images, screen-reader output).
4. **Verdict**: ready to merge, or the one or two things to fix first.

If nothing needs fixing, say so in one line. Don't invent findings to fill a section.
