# AGENTS.md: website projects

Shared rules for every AI coding tool that works in this repo: Claude Code, GitHub Copilot (chat, agent mode, cloud agent and code review), Codex, Cursor and anything else that reads `AGENTS.md`. Tool-specific extras live in their own files (see **Where the rules live**). When a rule here conflicts with a tool's default habit, this file wins.

## Project facts

Fill these in per repo. Agents: if a line is still blank, ask before guessing.

- **What this site is:** klypt's own site: one page for owners of gyms, salons and tuition centres in the Klang Valley, from a one-person web studio. Copy speaks as "I", and switches to "we" only if a second founder joins.
- **Stack:** React + Next.js (App Router) with TypeScript
- **Animation library:** none. CSS transitions only in v1.
- **v1 motion budget:** CSS transitions only. No signature interaction, smooth scrolling, scroll-linked animation, WebGL or page transitions. Nothing animates the headline or the first image.
- **Icon set:** Lucide
- **Install:** `npm install`
- **Dev server:** `npm run dev`
- **Build:** `npm run build`
- **Preview:** `npm run preview` builds the site and serves `out/` with Wrangler on port 8787. Speed figures are measured only on the live custom domain.
- **Lint / format:** `npm run lint` (no formatter set up yet)
- **Tests:** none yet
- **Deploy target:** Cloudflare Workers static assets (a static export in `out/`), deployed with `npm run deploy` from a clean working tree. Agents never deploy or roll back. They give Ming Ming the command.

Environment: Windows, PowerShell, VS Code. Every command you give me must run in PowerShell.

## Ground rules

- **Comments are required.** Put a short comment at the top of each code section saying what it is, and a brief note beside important lines. This rule beats any "minimal comments" style a tool or skill prefers. Never remove existing comments to tidy up, and never flag them as noise in review.
- **Less code, not a plainer design.** Write the simplest code that works, and keep the visual ambition. Don't add an abstraction, wrapper or dependency until a second real use needs it.
- **Check the libraries before building from scratch.** For an effect, background, text animation or UI pattern, look in **Online libraries** first, then restyle what you take to the project's tokens. Nothing should look stock.
- **One of each.** One animation library (GSAP or Motion). One icon set. One CSS approach (Tailwind or plain CSS with custom properties). One font pairing.
- **Match the stack.** React libraries only in React or Next projects. Plain HTML/CSS/JS, PHP and Angular projects use the framework-free options.
- **Show it, don't claim it.** Before saying a page is done, open it and check it at **375px** and **1440px** wide, with the keyboard only and with reduced motion turned on. Say what you checked, and say plainly what you could not check.
- **Small slices.** Build one section or feature at a time, get it working, then move on. Each slice should leave the site in a working state.
- **Ask before anything you can't undo.** Deleting files, changing the database schema, rewriting history, or touching anything outside this repo.

## Where the rules live

| File | Read by | Holds |
|---|---|---|
| `AGENTS.md` (this file) | All agents, including Copilot code review | Shared rules, standards, git, definition of done |
| `CLAUDE.md` | Claude Code | `@AGENTS.md` import plus the Claude skill workflow |
| `.github/copilot-instructions.md` | Copilot everywhere | Copilot-only behavior |
| `.github/instructions/*.instructions.md` | Copilot, matched by `applyTo` | Deep rules per language or concern, plus the code review checklist |
| `.github/prompts/*.prompt.md` | Copilot in VS Code | Reusable slash commands (`/review`, `/a11y-audit`, `/motion-pass`, `/ship-check`) |
| `.github/agents/reviewer.agent.md` | Copilot in VS Code | A read-only reviewer persona |

When a rule changes, change it here once. Only put something in a tool-specific file if it applies to that tool alone.

## Online libraries

You may browse, read docs from and install components from these. Check this list before building an effect, background, text animation or UI pattern from scratch.

- **How to use them:** open the component's page and use the install command it shows (most use `npx shadcn@latest add ...` or `npx jsrepo add ...`), or copy its source into `components/`. Then restyle it to the project's tokens.
- **Licences:** check them before adding anything and say which licence applies. Flag anything paid ("Pro") or not free for commercial use before using it, since client work is commercial.
- **Weight:** don't add a dependency for something a few lines of CSS can do.

**React / Next.js (shadcn-style, copy in and own the code)**

| Library | Use it for |
|---|---|
| React Bits, reactbits.dev | Animated text, backgrounds, cursors, 3D bits (MIT + Commons Clause: fine in client sites, can't resell the components) |
| shadcn/ui, ui.shadcn.com | Accessible base components everything else builds on |
| Magic UI, magicui.design | Animated landing-page details (MIT) |
| Aceternity UI, ui.aceternity.com | Showier hero sections and effects (free tier + paid Pro) |
| Motion Primitives, motion-primitives.com | Small, tasteful motion building blocks |
| Animate UI, animate-ui.com | Animated versions of shadcn components |
| Cult UI, cult-ui.com | Distinctive shadcn-style components |
| Kokonut UI, kokonutui.com | Modern UI blocks and effects |
| coss ui (formerly Origin UI), coss.com/ui | Deep set of form controls and app UI |
| Tailark, tailark.com | Marketing page sections (hero, pricing, features) |
| 21st.dev | Community marketplace: search here when the above don't have it |

**Any stack**

| Library | Use it for |
|---|---|
| Motion, motion.dev | Animations in React or plain JS |
| GSAP, gsap.com | Scroll-driven and timeline animation. All plugins are free, including for commercial use. |
| Three.js (threejs.org) / React Three Fiber + drei | 3D scenes |
| Spline, spline.design | 3D scenes designed visually, then embedded |
| Lenis, lenis.darkroom.engineering | Smooth scrolling |
| Uiverse, uiverse.io | Plain HTML/CSS buttons, loaders, toggles (check each item's licence) |
| HyperUI, hyperui.dev | Tailwind HTML sections, no framework needed |
| Lucide, lucide.dev | Icons |

**Inspiration only, never copy:** Godly (godly.website), Awwwards (awwwards.com). Use them to find a direction, then build our own. Never reproduce another site's layout, copy, brand or assets.

## Code standards

The `.github/instructions/` files hold the deep version of each section. This is the short version every agent must follow.

### HTML and structure
- Semantic elements first: `<header>`, `<nav>`, `<main>`, `<section>` with a heading, `<footer>`. One `<h1>` per page and no skipped heading levels.
- `<button>` for actions, `<a href>` for navigation. Never a clickable `<div>`.
- Every `<img>` has `alt` (empty for decoration), `width` and `height`. Below-the-fold images get `loading="lazy"`; the main hero image gets `fetchpriority="high"`.
- `<html lang>` is set. The viewport meta never blocks zoom.

### CSS
- Design tokens as custom properties (or the Tailwind theme): colours, type scale, spacing on a 4px grid, radii, shadows, z-index scale, easing curves and durations.
- Fluid type with `clamp()`. Use `svh`/`dvh`, not `100vh`. `min-width: 0` on grid and flex children that hold text.
- No `!important` except to override third-party CSS, with a comment saying why.

### JavaScript and TypeScript
- `const` by default, `let` when reassigned, never `var`. ES modules.
- `textContent` for text. `innerHTML` only with trusted, escaped strings.
- Clean up what you start: listeners, observers, timers, animation contexts and fetches (`AbortController`).
- TypeScript: `strict` on, no `any` without a comment saying why, and types derived from the source of truth (schema, API response) where possible.

### PHP and MySQL
- `declare(strict_types=1);` at the top of every PHP file.
- PDO with prepared statements for every query. Never build SQL from strings.
- Escape all output with `htmlspecialchars($value, ENT_QUOTES, 'UTF-8')`.
- `password_hash()` / `password_verify()`, CSRF tokens on every state-changing form, `session_regenerate_id(true)` on login.
- Secrets live in `.env` or a config file outside the web root, never in code.

### Accessibility (WCAG 2.2 AA, non-negotiable)
- Everything works with the keyboard alone, in a logical order, with a visible focus ring that reaches 3:1 contrast.
- Text contrast 4.5:1 (3:1 for large text). UI boundaries and icons 3:1.
- Every control has an accessible name that includes its visible label.
- Moving content that lasts longer than 5 seconds has a pause control.
- Pages reflow at 320px with no sideways scroll, and survive 200% zoom.

### Motion
- Animate `transform`, `opacity` and `clip-path` only. Never `width`, `height`, `top`, `left` or margins.
- Easing: ease-out for entering, ease-in-out for moving on screen, linear for constant loops. Never ease-in on UI.
- UI feedback 100 to 300ms. Scroll and storytelling motion can be longer.
- Never start from `scale(0)`; use 0.9 to 0.97 with `opacity: 0`.
- Hover motion only under `@media (hover: hover) and (pointer: fine)`.
- Every animation ships with a `prefers-reduced-motion` version: gentler for UI, none for parallax, autoplay and scroll-jacking.

### Performance budget
- Core Web Vitals "good" on mobile: LCP 2.5s or less, INP 200ms or less, CLS 0.1 or less.
- Images in AVIF or WebP, sized for their slot with `srcset`/`sizes`. Fonts self-hosted or preconnected, `font-display: swap`, at most two families.
- No new dependency over 30 KB gzipped without saying why it is worth it.

### Copy
- Sentence case for headings, buttons and labels. No exclamation marks, no "Oops", no "successfully".
- Buttons start with a verb: "Send message", "Book a room". Links name their destination, never "Click here".
- Errors say what went wrong and how to fix it, next to the field that failed.
- No hype words (seamless, supercharge, unlock, revolutionize) and no invented claims or numbers.

## Git

### Local agents (running in my terminal or IDE)
- Read-only git is fine: `git status`, `git diff`, `git log`, `git show`, `git branch` (list only).
- **Never run** anything that changes history, branches or the remote: `add`, `commit`, `push`, `pull`, `merge`, `rebase`, `reset`, `tag`, `switch`/`checkout`, `stash`, or any `gh pr` / `gh repo` / `gh release` command.
- When work is ready, end the reply with one code block of the exact commands for me to run, in order, one per line, working in PowerShell on Windows:

```powershell
git switch -c feat/hero-section
git add src/components/Hero.tsx src/app/page.tsx
git commit -m "feat(hero): add animated hero with split-text headline"
git push -u origin feat/hero-section
gh pr create --title "Add animated hero section" --body "What changed, why, and how to check it"
```

### Hosted agents (working in their own branch and PR)
Copilot cloud agent, Claude Code on the web and similar tools may commit to **their own branch only**. Never commit to `main`, never force-push, never merge, and never change repository settings.

### For everyone
- Stage named files, not `git add .`, unless every changed file belongs in the commit.
- Commit messages follow Conventional Commits (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`, `perf:`, `test:`), short and in the present tense, with an optional scope: `fix(nav): close menu on Escape`.
- Split a large change into several commits, each with its own `add` + `commit`.
- Never stage secrets, `.env` files, `node_modules`, build output or OS files.

## Definition of done

A change is done when all of these are true, and the reply or PR says how each was checked:

1. It does what was asked, and nothing else was changed along the way.
2. It builds, lints and passes tests with no new warnings.
3. Checked at 375px and 1440px, keyboard-only, with reduced motion on, and in each theme the site ships.
4. No new accessibility failures (axe or Lighthouse accessibility shows no new issues).
5. No console errors.
6. New dependencies are named with their licence and size.
7. Every new code section has its top comment, and important lines have notes.
8. The git commands block is ready (local agents) or the PR description is filled in (hosted agents).

## Code review (all reviewers)

Reviewers, including Copilot code review, follow `.github/instructions/code-review.instructions.md`. In short:

- Review in this order: correctness, security, accessibility, performance, these project rules, then maintainability.
- Every finding names the file and line, what breaks, for whom and how to fix it. Say whether it must be fixed before merge.
- Do not comment on formatting the formatter handles, on naming taste, or on comments being "too many". Comments are required here.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
