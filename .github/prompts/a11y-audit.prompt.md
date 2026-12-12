---
description: "WCAG 2.2 AA audit of a page or component, with fixes"
agent: "agent"
argument-hint: "File or component to audit, e.g. src/components/BookingForm.tsx"
---

Audit ${input:target:the file or component to audit} for accessibility, following `.github/instructions/accessibility.instructions.md`.

Walk it twice:

1. **Keyboard only.** Can every task be finished with Tab, Shift+Tab, Enter, Space, Escape and the arrow keys? Is focus always visible and never hidden behind sticky elements? Does focus return to the trigger when overlays close?
2. **Screen reader.** Does every control announce a name, role and state? Do errors and status messages get announced? Is the heading outline sensible?

Then check contrast, 320px reflow, 200% zoom, target sizes, reduced motion and pause controls for anything that moves longer than 5 seconds.

For each failure, give the WCAG criterion number, the file and line, who is blocked and the fix as code. List anything you couldn't verify from code alone under **Not verified**.

Ask before applying fixes. When I say go, apply them in the smallest change that works, keeping every existing comment and adding comments to new code as `AGENTS.md` requires.
