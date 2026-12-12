---
applyTo: "**/*.ts,**/*.tsx"
---

# TypeScript

These rules apply in React, Next.js and Angular projects alike. Framework rules live in `react-next.instructions.md` and `angular.instructions.md`.

## Compiler
- `strict: true` stays on. Don't turn off `strictNullChecks`, `noImplicitAny` or `noUncheckedIndexedAccess` to make an error go away.
- No `@ts-ignore`. If a suppression is truly needed, use `@ts-expect-error` with a comment saying why.

## Types
- No `any`. Use `unknown` for values you haven't checked, then narrow them. If `any` is unavoidable (an untyped library), add a comment saying why and keep it in one place.
- Parse data at the edge. API responses, form data, URL params and `localStorage` arrive as `unknown` and are validated (Zod or a hand-written guard) before use.
- Derive types from their source instead of repeating them: `z.infer<typeof schema>`, `ReturnType<typeof fn>`, `(typeof ROOM_TYPES)[number]`.
- Union types for states, so impossible combinations can't be written:

```ts
// Incorrect: loading and error can both be true, data can be stale
type State = { loading: boolean; error?: string; data?: Room[] };

// Correct: one state at a time
type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; rooms: Room[] };
```

- Handle every member of a union. A `switch` ends with a `never` check so adding a member is a compile error.
- `as` casts only after a check proves the type, with a comment. Never `as unknown as X`.
- Prefer `type` for unions and object shapes. `interface` is fine for objects that are extended.
- `readonly` for arrays and objects that shouldn't change after creation.

## Naming
- Types and components in `PascalCase`, values and functions in `camelCase`, constants that never change in `UPPER_SNAKE_CASE`.
- Booleans read as yes/no questions: `isOpen`, `hasError`, `canSubmit`.
- Event handlers: `handleSubmit` inside a component, `onSubmit` as the prop name.

## Functions
- Typed parameters and explicit return types on exported functions.
- An options object once a function takes more than three parameters.
- Pure helpers in their own module so they can be tested without the DOM.

## Errors
- Throw `Error` objects (or subclasses), never strings.
- `catch (err)` gives `unknown`. Narrow it with `err instanceof Error` before reading `.message`.
