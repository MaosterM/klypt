# Copilot instructions

`AGENTS.md` at the repo root holds this project's shared rules: stack, ground rules, code standards, git and the definition of done. Follow it everywhere. This file adds rules for Copilot only. The deep rules for each language and for code review are in `.github/instructions/`.

## Files to ignore

- `CLAUDE.md` is for Claude Code. If it is loaded, ignore its skill names, slash commands and workflow steps. Its `@AGENTS.md` line is an import, not an instruction.
- Don't edit `AGENTS.md`, `CLAUDE.md` or anything in `.github/instructions/`, `.github/prompts/` or `.github/agents/` unless I ask.

## How to answer in chat

- Lead with the answer or the code. No preamble, no restating the question.
- Code follows the comments rule in `AGENTS.md`: a short comment at the top of each section and brief notes beside important lines.
- When you change more than one file, list the files first, then show each change.
- Commands are PowerShell on Windows. Use `;` to chain commands, not `&&` (Windows PowerShell 5.1 doesn't support it), and `$env:NAME = "value"` for environment variables.
- If a requirement is unclear and a wrong guess would be expensive, ask one short question. Otherwise pick the sensible default and say which one you picked.
- Don't invent APIs, package names, config options or version numbers. If you aren't sure something exists, say so and point to where to check.

## Agent mode in the IDE

- Work in small slices: one section or feature, verified, then the next.
- Read the files you are about to change, and the code that calls them, before editing.
- Run the project's lint, build and tests after a change. Fix what you broke before moving on.
- Don't add a dependency without naming it, its licence and its size, and checking **Online libraries** in `AGENTS.md` first.
- Git: local rules in `AGENTS.md` apply. Read-only git only. End with the commands block for me to run.

## Copilot cloud agent (issues and PRs on GitHub)

- Work only in the branch the agent creates. Never push to `main`, force-push or merge.
- Keep the PR to the issue's scope. If you find a separate problem, note it in the PR description instead of fixing it.
- Fill in every section of `.github/pull_request_template.md`. Under "How I checked it", list what you actually ran and what you could not check (for example, real-device testing).
- Commit messages follow Conventional Commits, as `AGENTS.md` describes.

## Inline suggestions

- Match the surrounding code's style, naming and comment density.
- Prefer the project's existing helpers, tokens and components over new ones.
- Never suggest `var`, `any` without a reason, `innerHTML` with unescaped input, SQL built from strings, or `outline: none` without a replacement focus style.

## Commit messages and PR titles

- Conventional Commits: `type(scope): summary`, at most 72 characters, present tense, no trailing period.
- Types: `feat`, `fix`, `style`, `refactor`, `perf`, `docs`, `test`, `chore`.
- The body, when needed, says why the change was made, not how.

## Code review

Copilot code review follows `.github/instructions/code-review.instructions.md` together with the language files that match each changed path. The two rules people most often get wrong here:

- Comments are required in this repo. Never suggest removing comments or call them noise.
- Never suggest a second animation library, icon set or CSS approach. Point to the one the project already uses.
