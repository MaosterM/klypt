---
applyTo: "**/*.component.ts,**/*.component.html,**/*.service.ts,**/*.routes.ts,**/*.guard.ts,**/*.pipe.ts,**/*.directive.ts"
---

# Angular

## Components
- Standalone components, each importing exactly what its template uses.
- `changeDetection: ChangeDetectionStrategy.OnPush` on every component.
- Inject with the `inject()` function, not constructor parameters, in new code.
- Inputs and outputs with `input()`, `input.required()` and `output()`. Two-way binding with `model()`.
- Keep templates simple: move logic into `computed()` signals or the component class.

## State
- Signals for local and shared UI state: `signal()`, `computed()`, and `effect()` only for side effects outside Angular.
- Convert observables to signals with `toSignal()` at the edge. In templates, prefer signals or the `async` pipe over manual `subscribe()`.
- Any manual `subscribe()` is cleaned up with `takeUntilDestroyed()`.

```ts
// Incorrect: leaks a subscription
ngOnInit() { this.rooms$.subscribe(r => this.rooms = r); }

// Correct: a signal, no manual subscription
readonly rooms = toSignal(this.roomService.rooms$, { initialValue: [] });
```

## Templates
- Built-in control flow: `@if`, `@for` and `@switch`. Every `@for` has a `track` expression using a stable id (`track room.id`), plus an `@empty` block where an empty list is possible.
- `@defer` for heavy parts below the first screen (maps, galleries, 3D).
- Interpolation `{{ }}` only for dynamic text. Never `[innerHTML]` with user content, and never `DomSanitizer.bypassSecurityTrust*` without a comment explaining why the value is safe.
- `NgOptimizedImage` (`ngSrc`, `width`, `height`, `priority` on the hero image).

## Forms
- Typed reactive forms (`FormGroup<{...}>` or `NonNullableFormBuilder`).
- Validation messages next to each field, linked with `aria-describedby`, shown after the field is touched or the form is submitted.

## Services and HTTP
- `HttpClient` calls live in services, typed with the response type, and errors are handled with `catchError` and shown to the user.
- Interceptors for auth headers and error logging, not repeated code in every call.
- API base URLs come from environment config.

## Routing
- Lazy-load feature routes with `loadComponent` or `loadChildren`.
- Set the page title per route (`title` in the route config) and move focus to the page heading after navigation.

## Animation in Angular
- GSAP: create timelines in `afterNextRender()` inside a `gsap.context()`, and call `ctx.revert()` in `DestroyRef.onDestroy()`.
- Respect `prefers-reduced-motion` with `gsap.matchMedia()` as `motion.instructions.md` describes.
