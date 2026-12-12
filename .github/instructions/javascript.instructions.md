---
applyTo: "**/*.js,**/*.mjs,**/*.cjs"
---

# JavaScript

## Language
- `const` by default, `let` only when reassigned, never `var`.
- ES modules (`import`/`export`, `<script type="module">`). No globals except where a library requires them.
- `===` and `!==` only.
- Optional chaining (`a?.b`) and nullish coalescing (`a ?? b`) instead of long `&&` chains. Remember `0 || 10` is `10` but `0 ?? 10` is `0`.
- Wrap page scripts in a module or block so names don't leak.

## DOM
- Query once and keep the reference. Don't query inside loops or animation frames.
- Write text with `textContent`. Use `innerHTML` only for fixed markup you wrote, never with values from users, URLs, APIs or storage.
- Build repeated markup with `document.createElement` or a `<template>` element.
- Attach listeners in JS, never with inline `onclick=""` attributes.
- Use event delegation for lists: one listener on the parent, `event.target.closest(...)` to find the item.
- Scroll and touch listeners are `{ passive: true }` unless they call `preventDefault()`.
- Use `IntersectionObserver` for "when this enters the screen", `ResizeObserver` for "when this changes size". Not scroll or resize handlers.
- Batch DOM reads before writes. Never read layout (`offsetHeight`, `getBoundingClientRect()`) between style writes in a loop.

```js
// Incorrect: XSS if name comes from a form or URL
list.innerHTML += `<li>${name}</li>`;

// Correct
const li = document.createElement('li');
li.textContent = name; // text, never markup
list.append(li);
```

## Async and network
- `async`/`await` with `try`/`catch`. Every `fetch` checks `res.ok`.
- Every request that can be superseded or abandoned takes an `AbortController` signal.
- Show loading, error and empty states. Never leave a spinner forever.
- Disable a submit button while its request runs, then re-enable it, so a double click doesn't submit twice. Don't disable it before the user has submitted.

## Cleanup
- Anything you start, you stop: listeners (use `{ signal }` from an `AbortController` to remove many at once), observers (`disconnect()`), timers, `requestAnimationFrame` loops and animation timelines.
- On single-page navigation, tear down the old page's listeners and animations.

## Storage
- `localStorage` and `sessionStorage` can throw (private mode, quota). Wrap them in `try`/`catch`.
- Never store tokens, passwords or personal data in `localStorage`.

## Formatting values
- Numbers, currency and dates use `Intl.NumberFormat` and `Intl.DateTimeFormat` with an explicit locale.
- Money is handled in whole cents (integers), never floats.
- A date-only string like `"2026-12-12"` parses as UTC. Build local dates with `new Date(year, monthIndex, day)`.

## Errors and logging
- No `console.log` left in committed code. `console.error` with context is fine for real failures.
- User-facing errors say what failed and what to do next.
