---
applyTo: "**"
excludeAgent: "cloud-agent" # review rules only; older Copilot builds call this agent "coding-agent"
---

# Code review instructions

You are reviewing a pull request for a website built for real users and paying clients. Review the diff **and** the code it touches: callers of a changed function, the CSS a changed class relies on, the form a changed handler submits. A bug outside the diff that the change triggers counts.

Project rules live in `AGENTS.md`. Language rules live in the other `.github/instructions/` files that match each changed path. Apply all of them.

## Review order

Work through these in order. A finding in an earlier group matters more than one in a later group.

1. **Correctness.** Does it do what the PR says, in every state?
2. **Security.** Can a user, attacker or bad input make it leak, break or misbehave?
3. **Accessibility.** Can a keyboard, screen reader or reduced-motion user complete the task?
4. **Performance.** Does it hurt loading, input response or layout stability?
5. **Project rules.** Does it follow `AGENTS.md`?
6. **Maintainability.** Will the next person understand and safely change it?

## What every finding must contain

- The exact file and line.
- What goes wrong, for whom, and when. "Breaks when the list is empty", not "may cause issues".
- The fix, as code when it is short.
- Whether it **must be fixed before merge** or is a **suggestion**.

Must fix before merge: bugs, security holes, accessibility failures under WCAG 2.2 AA, a broken build or test, secrets in the diff, and anything that breaks a rule in `AGENTS.md` marked as required. Everything else is a suggestion.

## 1. Correctness

Check:
- Empty, loading, error and very long states. Zero items, one item, 500 items, a 60-character name, a missing image.
- Off-by-one errors, wrong comparison operators, `==` where `===` was meant, and inverted conditions.
- Async code: missing `await`, unhandled rejections, race conditions between two requests, state set after unmount.
- `fetch` without a `res.ok` check. A 404 or 500 is not an exception.
- Dates and numbers: time zones, `new Date("2026-12-12")` parsing as UTC, floating-point money, number formatting not using `Intl`.
- Event listeners, observers, intervals and animation timelines that are created but never cleaned up.
- Forms that submit twice on double click, or lose input on error.

```js
// Incorrect: a 500 response is treated as success
const data = await fetch(url).then(r => r.json());

// Correct: check the status, handle the failure
const res = await fetch(url, { signal });
if (!res.ok) throw new Error(`Booking request failed: ${res.status}`);
const data = await res.json();
```

## 2. Security

Must fix:
- Secrets, API keys, tokens or passwords in code, config, comments or test fixtures. Anything in `.env` committed.
- SQL built by string concatenation or interpolation.
- User input written into the page with `innerHTML`, `insertAdjacentHTML`, `document.write`, React `dangerouslySetInnerHTML` or Angular `bypassSecurityTrust*` without sanitising.
- PHP output not escaped with `htmlspecialchars($v, ENT_QUOTES, 'UTF-8')`.
- State-changing forms or endpoints without a CSRF token check.
- Passwords not hashed with `password_hash()`, or compared with `==` instead of `password_verify()`.
- File uploads that trust the file name or extension, store inside the web root, or skip size and type checks.
- Server-only values exposed to the browser, such as a secret in a `NEXT_PUBLIC_` variable or in client bundle code.
- `target="_blank"` links to other sites without `rel="noopener noreferrer"`.
- Error messages or stack traces shown to users in production.

```php
// Incorrect: SQL injection
$rows = $db->query("SELECT * FROM rooms WHERE type = '$type'");

// Correct: prepared statement
$stmt = $db->prepare('SELECT * FROM rooms WHERE type = :type');
$stmt->execute(['type' => $type]);
$rows = $stmt->fetchAll();
```

## 3. Accessibility (WCAG 2.2 AA)

Must fix:
- A clickable `<div>` or `<span>`. Use `<button>` for actions and `<a href>` for navigation.
- An icon-only button without an accessible name, or a name that doesn't include the visible label.
- `outline: none` or `outline: 0` without a visible `:focus-visible` replacement that reaches 3:1 contrast.
- A form field without a `<label>`. A placeholder is not a label.
- Errors shown only in colour, or not tied to their field with `aria-describedby`.
- An `<img>` without `alt`. Decorative images use `alt=""`.
- A custom widget (menu, tabs, dialog, carousel) without keyboard support: Escape closes, arrows move, focus is trapped in modals and returned on close.
- A sticky header that covers the focused element.
- Motion without a `prefers-reduced-motion` alternative. Moving content longer than 5 seconds with no pause control.
- Text contrast below 4.5:1 (3:1 for 24px+ or 18.67px+ bold). UI boundaries below 3:1.
- Touch targets smaller than 24×24 CSS px without enough spacing.
- `maximum-scale=1` or `user-scalable=no` in the viewport meta.

```html
<!-- Incorrect: not focusable, no role, no name -->
<div class="icon-btn" onclick="openMenu()"><svg>...</svg></div>

<!-- Correct -->
<button type="button" class="icon-btn" aria-expanded="false" aria-controls="site-menu">
  <svg aria-hidden="true">...</svg>
  <span class="sr-only">Open menu</span>
</button>
```

## 4. Performance

Flag:
- Images without `width` and `height` (layout shift), without `srcset`/`sizes`, or larger than their slot.
- The main hero image lazy-loaded. It should be eager with `fetchpriority="high"`.
- A new dependency over 30 KB gzipped, or one that does something a few lines of CSS or JS could do.
- Animation of `width`, `height`, `top`, `left`, `margin` or large `filter: blur()` values.
- `scroll` or `resize` handlers doing layout reads and writes on every event. Use `IntersectionObserver`, `ResizeObserver` or a throttled handler.
- Layout thrashing: reading `offsetHeight` or `getBoundingClientRect()` between style writes in a loop.
- Fonts loaded without `font-display: swap`, or more than two families.
- React: state that should be derived, effects that set state from props, lists without stable keys, large client components that could be server components in Next.js.
- N+1 database queries in PHP loops.

## 5. Project rules from `AGENTS.md`

Must fix:
- A new code section without a short comment at the top saying what it is.
- Removed existing comments, unless the code they described was removed too.
- A second animation library (GSAP and Motion together), a second icon set, or a second CSS approach.
- A React-only library in a plain HTML, PHP or Angular project.
- A new dependency with no licence stated in the PR, or a paid or non-commercial licence.
- A component copied from a library and left looking stock, with its default colours, radius and fonts instead of the project's tokens.
- Hard-coded colours, spacing or font sizes where a token exists.
- Spacing values off the 4px grid without a reason.
- Commands in docs or scripts that don't run in PowerShell.

Suggest:
- An effect built from scratch when one of the libraries in **Online libraries** already provides it.
- Copy that breaks the rules: title case, exclamation marks, "Click here", vague errors, hype words.

## 6. Maintainability

Suggest:
- Functions longer than about 50 lines that do several unrelated things.
- Duplicated logic in three or more places.
- Names that hide what a value is (`data2`, `temp`, `handleStuff`).
- Magic numbers that should be named constants or tokens.
- Dead code, commented-out blocks and leftover `console.log`.
- An abstraction with one caller. Inline it.

## Tests and evidence

- New logic with branching (validation, pricing, date maths, auth) should have tests if the project has a test setup. Suggest the specific cases to cover.
- A UI change should say in the PR description that it was checked at 375px and 1440px, with the keyboard, and with reduced motion on. If it doesn't, ask for that check. Don't block merge on it unless something looks broken.

## PR hygiene

Must fix:
- `.env`, `node_modules`, build output, `.DS_Store` or editor folders in the diff.
- Lockfile changes with no matching `package.json` change and no explanation.

Suggest:
- A PR title that isn't a Conventional Commit (`feat(rooms): add availability calendar`).
- A PR mixing unrelated changes. Suggest splitting it.

## Do not comment on

- Formatting that Prettier, ESLint or the editor already handles.
- Naming or structure that is a matter of taste and already consistent with the file.
- The number of comments. Comments are required in this repo.
- Rewriting working code into a different style with no bug, risk or rule behind it.
- Files the PR didn't change, unless the change breaks them.
- Generated files, lockfile internals and vendored libraries.

## When unsure

If you can't tell whether something is a bug without context you don't have, ask a question in the comment instead of asserting a problem. Name what you would need to know.
