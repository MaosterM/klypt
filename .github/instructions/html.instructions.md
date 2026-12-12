---
applyTo: "**/*.html,**/*.php,**/*.component.html"
---

# HTML and templates

## Document
- Start with `<!DOCTYPE html>` and `<html lang="en">` (or the site's language).
- Viewport: `<meta name="viewport" content="width=device-width, initial-scale=1">`. Never `maximum-scale` or `user-scalable=no`.
- Every page has a unique `<title>` and `<meta name="description">`. Shareable pages also get Open Graph tags (`og:title`, `og:description`, `og:image`).
- Load scripts with `defer` or `type="module"`. No render-blocking scripts in `<head>`.

## Structure
- Landmarks: one `<header>`, one `<nav>` per navigation block (labelled with `aria-label` if there's more than one), one `<main id="main">`, one `<footer>`.
- The first focusable element is a "Skip to content" link pointing at `#main`.
- One `<h1>` per page. Headings follow the outline (`h2` under `h1`, `h3` under `h2`) and describe their section.
- Use `<section>` only when it has a heading. Otherwise use `<div>`.
- Lists of things are `<ul>`/`<ol>`. Tabular data is a `<table>` with `<th scope>` and a `<caption>`.

## Interactive elements
- `<button type="button">` for actions, `<button type="submit">` in forms, `<a href>` for navigation. A link must have a real `href` so Ctrl+click and middle-click work.
- External links that open a new tab: `target="_blank" rel="noopener noreferrer"`, and say so in the text or an icon label.
- Don't nest interactive elements (a button inside a link, or a link inside a button).

## Images and media
- Every `<img>` has `alt`, `width` and `height`. Decorative images use `alt=""`.
- Use `<picture>` or `srcset` + `sizes` so phones don't download desktop images.
- The main hero image (the likely LCP element): no `loading="lazy"`, add `fetchpriority="high"`.
- Everything below the first screen: `loading="lazy" decoding="async"`.
- Inline SVG icons that sit beside text get `aria-hidden="true"`. A meaningful SVG gets `role="img"` and a `<title>`.
- Video: `muted playsinline` for autoplay, a poster image, and no autoplay with sound. Autoplaying video longer than 5 seconds needs a pause button.

## Forms
- Every field has a visible `<label for>`. A placeholder shows an example, never the label.
- Use the right `type` and `inputmode` (`email`, `tel`, `number`, `date`) and an `autocomplete` token (`name`, `email`, `tel`, `street-address`, `current-password`, `new-password`, `one-time-code`).
- Group related controls with `<fieldset>` and `<legend>` (for example, room type radios).
- Required fields use `required` and say "required" in the label or a note, not only with an asterisk.
- Error messages sit next to their field, are linked with `aria-describedby`, and the field gets `aria-invalid="true"`.
- Never block paste.

```html
<!-- Incorrect -->
<input placeholder="Email">

<!-- Correct -->
<label for="email">Email</label>
<input id="email" name="email" type="email" autocomplete="email" required
       aria-describedby="email-error">
<p id="email-error" class="field-error" hidden>Enter an email like name@example.com</p>
```

## Templates (PHP, Angular)
- Escape every dynamic value. PHP: `<?= e($value) ?>` where `e()` wraps `htmlspecialchars($v, ENT_QUOTES, 'UTF-8')`. Angular: interpolation `{{ }}` only; never `[innerHTML]` with user content.
- Keep logic out of templates. Compute values before rendering.

## Comments
- Mark each major block with an HTML comment saying what it is, for example `<!-- ===== Rooms: filter bar and results grid ===== -->`.
