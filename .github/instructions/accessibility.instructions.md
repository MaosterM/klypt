---
applyTo: "**/*.html,**/*.php,**/*.tsx,**/*.jsx,**/*.component.html,**/*.css,**/*.scss"
---

# Accessibility (WCAG 2.2 AA)

Every finding cites the WCAG criterion it breaks. Anything that isn't a Level A or AA failure is a suggestion.

## Keyboard (2.1.1, 2.4.3, 2.4.7, 2.4.11)
- Every pointer action has a keyboard path. Tab moves between controls, Enter and Space activate buttons, Escape closes overlays, arrow keys move inside menus, tabs and radio groups.
- Tab order follows the visual order. No positive `tabindex`. Use `tabindex="0"` to join the order and `tabindex="-1"` for programmatic focus only.
- A visible focus indicator on every focusable element, styled with `:focus-visible`, reaching 3:1 against the colours around it.
- A fixed header or cookie banner never covers the focused element. Add `scroll-padding-top` equal to the header's height.

## Dialogs and overlays
- Prefer `<dialog>` opened with `showModal()`. It traps focus, makes the page behind inert and closes on Escape.
- On open, move focus inside. On close, return focus to the button that opened it.
- A custom overlay sets `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and `inert` on the background.

## Names, roles and states (4.1.2, 2.5.3)
- Native elements before ARIA. Don't add a role a native element already has.
- Icon-only buttons have a name that says the action ("Close menu"), never the icon ("X").
- The accessible name starts with the visible label text.
- Toggles expose their state: `aria-expanded` on disclosure buttons, `aria-pressed` on toggle buttons, `aria-current="page"` on the current nav link.
- `aria-hidden="true"` on decoration only. Never on anything focusable or on a parent of focusable elements.

## Forms (1.3.1, 3.3.1, 3.3.2, 3.3.7)
- Visible `<label>` for every field, joined to it by `for` or wrapping.
- Required fields are marked in text, not by colour alone.
- On submit, mark failing fields `aria-invalid="true"`, link each message with `aria-describedby`, and move focus to the first invalid field.
- Don't make people retype information they already entered in the same flow.
- Validate on submit. Don't disable the submit button until the form is valid.

## Announcements
- Status messages (saved, copied, results updated) go in a `role="status"` region that exists, empty, before the message is written.
- `role="alert"` only for urgent errors not tied to a field.

## Visual (1.4.1, 1.4.3, 1.4.11, 1.4.10, 1.4.4, 1.4.12)
- Text contrast 4.5:1, or 3:1 for text at least 24px or 18.67px bold. Check text over images and gradients at their worst point.
- UI component boundaries, focus rings and meaningful icons reach 3:1.
- Colour is never the only signal. Pair it with text, an icon or an underline. Links in body text are underlined.
- Content reflows at 320px wide with no sideways scrolling, and works at 200% zoom.
- Text survives user spacing overrides: no fixed heights on text containers.

## Targets (2.5.8)
- Interactive targets are at least 24×24 CSS px, or spaced so a 24px circle around each doesn't overlap another. Aim for 44px on touch layouts.
- Every drag action has a single-click alternative (2.5.7).

## Motion and time (2.2.2, 2.3.3)
- Moving, blinking or auto-scrolling content longer than 5 seconds has a pause button.
- `prefers-reduced-motion: reduce` removes parallax, autoplay and movement, keeping short fades.
- Nothing flashes more than three times per second.
- Toasts with an action or an error stay until dismissed.

## Images and media (1.1.1, 1.2.2)
- Informative images: `alt` describes the meaning. Functional images (a logo link): `alt` describes the destination. Decorative images: `alt=""`.
- Videos with speech have captions. Audio-only content has a transcript.

## Structure (1.3.1, 2.4.1, 2.4.2, 2.4.6)
- A "Skip to content" link as the first focusable element.
- Landmarks: `header`, `nav`, `main`, `footer`. One `<h1>`, and headings that describe their section.
- A unique, descriptive `<title>` per page. Single-page apps update it on navigation.

## Screen-reader-only text
Use one shared utility, never `display: none` (which hides it from screen readers too):

```css
/* Visually hidden, still read aloud */
.sr-only {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip-path: inset(50%); white-space: nowrap;
}
```
