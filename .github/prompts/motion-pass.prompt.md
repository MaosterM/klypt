---
description: "Review and fix the animation in a file: purpose, easing, duration, cleanup, reduced motion"
agent: "agent"
argument-hint: "File with the animations, e.g. src/scripts/scroll-scenes.js"
---

Review the animation in ${input:target:the file to review} against `.github/instructions/motion.instructions.md`.

For each animation, decide:

1. **Should it exist?** How often will people see it, and what is its purpose (feedback, spatial, state, preventing a jump, explanation, delight)? If it fails, recommend removing it.
2. **Properties.** Only `transform`, `opacity` and `clip-path`? No `scale(0)` start?
3. **Easing and duration.** Do they match the table? Is there any ease-in on UI?
4. **Interruption.** Can people trigger it twice quickly, and does it recover smoothly?
5. **Cleanup.** Are GSAP contexts or `useGSAP` scopes reverted, ScrollTriggers killed, listeners removed?
6. **Reduced motion and pointer.** Is there a `prefers-reduced-motion` version? Are hover and cursor effects gated to fine pointers? Does anything that moves longer than 5 seconds have a pause button?

Then make the fixes, keeping the visual intent. Use the project's one animation library and its easing tokens. Comment each animation block with what it does and why it exists.

End with what I should feel-check myself, for example "play the hero reveal at slow motion in DevTools" or "try the drawer swipe on a real phone".
