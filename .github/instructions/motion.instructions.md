---
applyTo: "**/*.js,**/*.ts,**/*.tsx,**/*.jsx,**/*.css,**/*.scss,**/*.component.ts"
---

# Motion and animation

This project uses CSS transitions only in v1. The GSAP and Motion sections apply only if a library is added later.

## Should it animate?
- Things people do many times a day (typing, keyboard shortcuts, opening a menu they use constantly) get no animation or a very fast, subtle one.
- Every animation has a purpose you can name: feedback, showing where something came from, a state change, avoiding a jarring jump, or explaining something on a marketing page. "It looks cool" is only enough for rare moments like a first visit or a success screen.
- Content people are reading or acting on (prices, forms, charts) doesn't move for decoration.

## Tool
- One animation library per project: GSAP or Motion. CSS transitions for hover, press and simple state changes in either case.
- GSAP for scroll-driven scenes, pinning and long timelines. Motion for React enter and exit, layout animation and gestures.

## Properties
- Animate `transform`, `opacity` and `clip-path` only.
- Never start from `scale(0)`. Use `scale(0.9)` to `scale(0.97)` with `opacity: 0`.
- Popovers and menus scale from the element that opened them (`transform-origin`). Modals scale from the centre.

## Easing and duration

| Situation | Easing | Duration |
|---|---|---|
| Entering or exiting | ease-out: `cubic-bezier(0.23, 1, 0.32, 1)` or GSAP `power3.out` | 150 to 300ms |
| Moving on screen | ease-in-out: `cubic-bezier(0.77, 0, 0.175, 1)` or `power2.inOut` | 200 to 400ms |
| Hover and colour | `ease` | 120 to 200ms |
| Button press | ease-out | 100 to 160ms |
| Constant loops (marquee, progress) | linear | as needed |
| Modals and drawers | ease-out or a spring | 200 to 500ms |

- Never ease-in on UI. It delays the moment people are watching.
- Springs (bounce 0.1 to 0.3) for drag, swipe and things people can interrupt.
- Stagger groups by 30 to 80ms. Never bring in every element at once, and never fly each card in from a different side.
- Interactions people can trigger repeatedly use transitions, which change direction smoothly, not keyframes that restart.

## GSAP rules
- Register plugins once: `gsap.registerPlugin(ScrollTrigger)`.
- Put every animation for a page or component inside `gsap.context()` (or `useGSAP` in React) and revert it on teardown.
- Use `gsap.matchMedia()` so reduced-motion users get a calm page and the setup reverts if the preference changes.
- Scroll animations: `scrub` for scenes tied to scroll position, `toggleActions` for one-shot reveals. Don't mix both on one element.
- Use function values with `invalidateOnRefresh: true` for anything measured from the viewport.
- Call `ScrollTrigger.refresh()` after fonts and images that change layout have loaded.
- Create ScrollTriggers in page order, top to bottom, so pin spacing is calculated correctly.
- With Lenis: drive it from GSAP's ticker and call `ScrollTrigger.update` on Lenis scroll.

```js
// Page motion: reverts cleanly, respects reduced motion
const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.hero-title', { yPercent: 20, opacity: 0, duration: 0.8, ease: 'power3.out' });
  gsap.to('.hero-bg', {
    yPercent: -15, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }, // tied to scroll
  });
  return () => { /* undo anything set up outside GSAP here */ };
});
```

## Reduced motion
- Every animation that moves, scales or blurs has a `prefers-reduced-motion: reduce` version.
- For UI, keep short opacity fades and instant state changes. Remove slides and scaling.
- Remove parallax, autoplaying motion, scroll-jacking and long pinned scenes entirely.
- Moving content that lasts more than 5 seconds (marquees, carousels, background video) needs a visible pause button, whatever the preference.

## Pointer
- Hover motion, cursor followers, magnetic buttons and tilt effects only for `(hover: hover) and (pointer: fine)`. Touch screens fire fake hovers.
- Custom cursors never hide the real cursor over text inputs, and never carry information the real cursor doesn't.

## Performance
- Never animate `width`, `height`, `top`, `left`, `margin`, `padding` or large blurs.
- `will-change` only on elements about to animate, removed afterwards.
- Canvas and WebGL loops pause when the tab is hidden or the element is off screen.
- Test on a mid-range phone, or with 4× CPU throttling in DevTools, before calling motion done.
