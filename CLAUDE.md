@AGENTS.md

# CLAUDE.md: website projects (Claude Code)

The import above loads `AGENTS.md`: project facts, ground rules, online libraries, code standards, git rules and the definition of done. Everything there applies here. This file adds only what is specific to Claude Code: which skill leads each step, and how to work alongside Copilot.

If a rule needs to change for every tool, change it in `AGENTS.md`, not here.

## Claude-specific ground rules

- **Load the skill first.** Each workflow step names a **lead** skill to load before doing the work, and **also** skills to use when the step needs more. Don't work from memory of a skill.
- **One lead per step.** The direction skills (`design-taste-frontend`, `impeccable`, `frontend-design`, `unslop:unslop`) each set their own aesthetic. Pick one to set direction and use the others only to check or refine. Never blend two directions on one page.
- **Missing skill:** if a skill named here isn't available in this session, say so in one line and carry on without it. Don't imitate it.
- **EGM skills only run when I start them.** You can't call them yourself. When the step fits, suggest the command (for example "run `/egm-brainstorm`").
- **Two skills are called unslop.** `unslop:unslop` (heydamir) fixes **UI**. `pstack:unslop` fixes **writing**. Always use the full name.
- **Comments win over minimalism.** The comments rule in `AGENTS.md` overrides `ponytail` and `pstack`. Never run `pstack:no-comments` or the comment-sicko agent on this repo.
- **Ponytail means less code, not a plainer design.** Keep the code minimal and keep the visual ambition.
- **Prove it works.** Load `pstack:principle-prove-it-works` before saying a page is done, then check at 375px and 1440px as `AGENTS.md` describes.
- **Permissions.** `.claude/settings.json` allows web fetches from the library sites and read-only git, and denies every git write and `gh pr` / `gh repo` / `gh release` command. Don't look for a way around a denied command. Give me the command instead.

## Workflow

### 0. Setup (once per repo)
- Lead: `claude-code-setup:claude-automation-recommender`, for hooks, MCP servers and subagents that fit this stack.
- Then fill in the **Project facts** block in `AGENTS.md` with me.

### 1. Shape the idea
- Lead (I run it): `/egm-brainstorm` → `/egm-draft` → `/egm-review` for a multi-page site or a big feature; `/egm-lite` for small changes.
- Also: `mattpocock-skills:grill-me` (pressure-test the plan), `agent-skills:idea-refine`, `agent-skills:spec-driven-development`.

### 2. Direction and taste
- Lead for landing, portfolio, marketing and business sites: `design-taste-frontend`.
- Lead for app UI and dashboards: `impeccable:impeccable` (start with its critique or audit commands on existing UI).
- Also: `frontend-design:frontend-design`, `emil:emil-design-eng`, `emil:apple-design`, `design-skills:ux-strategy`, `design-skills:design-elevation`.
- Exploring options: `superdesign:superdesign` (canvas drafts), `mattpocock-skills:prototype` (throwaway versions), `agent-diagrams-canvas` (wireframes).
- Starting from a site I like: `extract-design-system` to pull its tokens as a starting point, then make it our own. Inspiration only, never a copy.

### 3. Design system and tokens
- Lead: `tailwind-design-system` if the project uses Tailwind, otherwise `design-systems-frontend-architecture`.
- Also: `interfaces:better-colors`, `interfaces:better-typography`, `interfaces:better-layout`, `interfaces:better-ui`.
- Audits and docs: `design:design-system`, `design-skills:design-systems`.

### 4. Build
- Lead: `agent-skills:frontend-ui-engineering`, built in small slices with `agent-skills:incremental-implementation`.
- Code shape: `ponytail:ponytail` (simplest code that works), `pstack:typescript-best-practices` for `.ts` and `.tsx`.
- Effects, backgrounds, text animation, page sections: check **Online libraries** in `AGENTS.md` first, then restyle.
- 3D and WebGL (Three.js, R3F, Spline): `3d-web-experience`.
- From Figma: `figma:figma-design-to-code`, `interfaces:build-design`.
- Hero art, banners, graphics: `banner-design`, the Canva plugin skills, `agent-ui-design-stack`.

### 5. Motion
- Lead: `emil:animate`.
- Also: `emil:choreograph` (several elements together), `emil:gestures` (drag and swipe), `interfaces:better-motion`, `design-skills:interaction-design`.
- Finding the right amount: `emil:find-animation-opportunities`, `emil:remove-animations`.
- Jank or mobile feel: `emil:animation-performance`, `emil:mobile-native`.
- Scroll scenes with GSAP: follow `.github/instructions/motion.instructions.md` too (cleanup, `matchMedia`, refresh after fonts load).

### 6. Copy
- Lead: `interfaces:better-writing`.
- Also: `design-skills:ux-writing`, `design:ux-copy`.
- Finish with `pstack:unslop` to strip AI-sounding phrasing.

### 7. Unslop pass
- Lead: `unslop:unslop`. Run it on every finished screen before review to remove purple gradients, glows, emoji labels and uneven spacing.
- If the screen is mostly designed already, use its polish mode: fix only what the audit finds and keep the direction.

### 8. Review
- Design (lead): `interfaces:better-interface` (one ranked report). Also `design:design-critique`, `design-skills:design-critique`, impeccable's critique.
- Stress-test: `emil:break-ui` (worst-case data), `emil:fix-layout-shift`.
- Accessibility (lead): `interfaces:better-accessibility`. Also `agent-skills:accessibility-engineering` (axe or pa11y), `design-skills:accessibility-audit`.
- Performance: `agent-skills:performance-optimization`, `agent-skills:webperf`.
- Code (lead): `ponytail:ponytail-review`. Also `agent-skills:code-review-and-quality`, `mattpocock-skills:code-review`, `engineering:code-review`. Use `ponytail:ponytail-audit` for the whole repo and `pstack:thermos` for a big branch.
- Security (forms, auth, PHP and MySQL, APIs): `security-review`, `agent-skills:security-and-hardening`.
- Before shipping something big: `pstack:interrogate`.

### 9. Debug
- Lead: `mattpocock-skills:diagnosing-bugs`.
- Also: `agent-skills:debugging-and-error-recovery`, `engineering:debug`.
- Browser-only bugs: `agent-skills:browser-testing-with-devtools` (needs the Chrome DevTools MCP).
- Bug shown in a screen recording: `watch-video:watch-video`.

### 10. Ship
- Lead: `agent-skills:shipping-and-launch`.
- Finish with the git commands block (see **Git** in `AGENTS.md`), never by running it.
- Handing over to a client or another developer: `design:design-handoff`.

## Working alongside Copilot

Copilot reviews my pull requests using `AGENTS.md` and the files in `.github/`. Claude and Copilot follow the same rules, so their reviews should agree.

- **Reading Copilot's review.** `gh pr` commands are denied here, so ask me to run `gh pr view <number> --comments` and paste the output, or to paste the comments from GitHub.
- **Triage every comment.** Fix the ones that are real. Push back, with the rule's name, on any that contradict `AGENTS.md`. The usual example is Copilot suggesting fewer comments. List what you fixed and what you declined, one line each.
- **Fixes come back as a git commands block,** like any other change.
- **Rules drift.** If Copilot keeps flagging something that is actually fine here, or keeps missing something, suggest the line to add to the matching `.github/instructions/` file, and I'll decide.
