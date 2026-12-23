---
applyTo: "**/*.tsx,**/*.jsx"
---

# React and Next.js

Skip this file in Angular projects. Angular components are covered by `angular.instructions.md`.

## Components
- Function components only. One exported component per file, named like the file.
- Props are typed. Destructure them in the signature.
- Keep components small: if a component handles data fetching, state and a large layout, split out the layout.
- Library components copied in (shadcn/ui, Magic UI, React Bits and the rest) live in `components/` and are restyled to the project's tokens. Leave a comment at the top naming the source and its licence.

## State and effects
- Don't store what you can compute. Derive values during render, and use `useMemo` only when the computation is measurably slow.
- `useEffect` is for syncing with something outside React (subscriptions, the DOM, timers). Not for deriving state from props or for handling events.
- Every effect that subscribes, listens or starts a timer returns a cleanup function.
- Lists use stable keys from the data (`room.id`). Never the array index for lists that can reorder, filter or grow.
- Lift state only as far as it needs to go. Use context for app-wide values (theme, session), not for frequently changing data.

```tsx
// Incorrect: state copied from props, an effect to keep it in sync
const [total, setTotal] = useState(0);
useEffect(() => setTotal(items.reduce((s, i) => s + i.price, 0)), [items]);

// Correct: derived during render
const total = items.reduce((sum, item) => sum + item.price, 0); // cents, integers
```

## Next.js App Router
- Components are server components by default. Add `'use client'` only to the smallest component that needs state, effects, event handlers or browser APIs.
- Fetch data in server components or route handlers, not in client effects, unless it must update live.
- Secrets stay on the server. Only values meant for the browser use the `NEXT_PUBLIC_` prefix.
- Don't use `next/image`: this site is a static export. Use the project's `Picture` component: `<picture>` with pre-sized AVIF and WebP sources, an `<img>` with `width`, `height` and `alt`, and `fetchPriority="high"` on the first image. Use `next/font` for fonts. Use `next/link` for internal links.
- Page metadata through the `metadata` export or `generateMetadata`, not hand-written `<head>` tags.
- Every route that fetches data has `loading.tsx` and `error.tsx`, and `not-found.tsx` where a missing item is possible.
- Server actions validate their input (Zod) and check authorisation. Treat them as public endpoints.

## Animation in React
- Use the project's one animation library.
- GSAP: use the `useGSAP` hook from `@gsap/react` with a `scope` ref, so every tween and ScrollTrigger is cleaned up on unmount.
- CSS transitions only in v1 (see `AGENTS.md`). If Motion is added later, use `LazyMotion` with `m` components and respect `useReducedMotion()`.
- Never animate on every render. Animations run on mount, on state change or on scroll.

```tsx
// GSAP in React: scoped and cleaned up automatically
const container = useRef<HTMLDivElement>(null);
useGSAP(() => {
  gsap.from('.card', { y: 24, opacity: 0, stagger: 0.06, ease: 'power3.out' });
}, { scope: container }); // selectors only match inside container
```

## Accessibility in React
- `htmlFor` on labels, `aria-*` attributes as written in HTML.
- Use the Radix or shadcn primitive (Dialog, DropdownMenu, Tabs) instead of building focus management by hand.
- Move focus to the new page's `<h1>` or `<main>` after client-side navigation if the framework doesn't.
- Never `dangerouslySetInnerHTML` with content that didn't come from a trusted, sanitised source.
