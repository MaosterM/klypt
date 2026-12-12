---
applyTo: "**/*.css,**/*.scss"
---

# CSS

## Tokens
- All colours, font sizes, spacing, radii, shadows, z-indexes, easing curves and durations come from custom properties in one tokens block (or the Tailwind theme). No raw hex values or pixel sizes in component rules where a token exists.
- Spacing sits on a 4px grid (4, 8, 12, 16, 24, 32, 48, 64...). A 2px nudge inside small controls is fine.
- Name tokens by role, not by value: `--color-ink`, `--color-surface`, `--space-4`, not `--dark-blue` or `--16px`.
- Dark mode swaps token values (`light-dark()` or a `[data-theme=dark]` block). Component rules never change.
- Keep one z-index scale: for example `--z-nav: 100; --z-overlay: 200; --z-modal: 300; --z-toast: 400`.

```css
/* Incorrect: raw values scattered through components */
.card { padding: 18px; color: #2b2b3a; border-radius: 13px; }

/* Correct: tokens, on the 4px grid */
.card { padding: var(--space-5); color: var(--color-ink); border-radius: var(--radius-card); }
```

## Layout
- Grid and flexbox for layout. No floats except for text wrap.
- Give grid tracks `minmax(0, 1fr)` and text-holding flex or grid children `min-width: 0`, so long words can't widen the page.
- Heights: `min-height` for text containers, never a fixed `height`. Full-screen sections use `100svh` or `100dvh`, not `100vh`.
- Fluid type with `clamp()`, for example `font-size: clamp(2rem, 1.2rem + 4vw, 4.5rem)`.
- Use logical properties (`margin-inline`, `padding-block`, `inset-inline-start`) in new code.
- Container queries (`@container`) for components that change with their own width. Media queries for page-level layout.
- `img, video, svg { max-width: 100%; height: auto; }` in the base styles.
- The page never scrolls sideways at 320px wide. `overflow-x: clip` on `body` hides the symptom, not the cause, so fix the element that overflows.

## Interaction states
- Every interactive element has hover, `:focus-visible`, active and disabled styles.
- Focus rings: never remove them. A custom ring reaches 3:1 against every colour around it. Use `outline` (it follows border-radius and survives forced-colours mode).
- Hover effects that move or scale go inside `@media (hover: hover) and (pointer: fine)`. Colour-only hovers can stay outside.
- Transitions name their properties. Never `transition: all`.

```css
/* Correct */
.button { transition: background-color 150ms ease, transform 120ms var(--ease-out); } /* colour: ease, movement: ease-out */
.button:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 3px; }
@media (hover: hover) and (pointer: fine) {
  .button:hover { transform: translateY(-1px); }
}
```

## Motion in CSS
- Animate `transform`, `opacity` and `clip-path` only.
- Every animation or transition that moves things has a reduced-motion version:

```css
@media (prefers-reduced-motion: reduce) {
  .reveal { transition: opacity 200ms linear; transform: none; } /* keep the fade, drop the movement */
}
```

- `will-change` only on elements that are about to animate, and removed afterwards. Never on many elements at once.

## Specificity and structure
- Low, flat specificity: single classes. No IDs in selectors. No `!important` except to beat third-party CSS, with a comment saying why.
- Group rules by component, each group starting with a comment saying what it is.
- Tailwind projects: use theme tokens, not arbitrary values like `p-[13px]` or `text-[#333]`. Extract a component when the same 8+ class list repeats three times.
