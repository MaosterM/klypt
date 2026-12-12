---
description: "Pre-ship check against the definition of done, then the git commands to run"
agent: "agent"
---

Check my current changes against the **Definition of done** in `AGENTS.md`, item by item.

1. Run the project's lint, build and tests (see **Project facts** in `AGENTS.md`) and report the results.
2. Check for leftover `console.log`, commented-out code, `.env` or other secrets, and files that don't belong in the commit.
3. Check every new code section has its top comment.
4. List new dependencies with their licence and gzipped size.
5. List what still needs checking by eye: 375px and 1440px, keyboard-only, reduced motion. Say which of these you could and couldn't do.

Then show a table with one row per definition-of-done item, marked done, failed or not verified.

If everything passes, end with one PowerShell code block of git commands for me to run: a new branch named `type/short-description`, `git add` with the exact files (never `git add .` unless every changed file belongs), Conventional Commit messages (split into several commits if the change is large), `git push -u`, and `gh pr create` with a title and a body that follows `.github/pull_request_template.md`.

Do not run any of the git commands yourself.
