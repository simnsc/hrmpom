# Implementation: Task Group 1 — Shared UI Components (Label + Number Input)

## Summary

Implemented reusable shared UI primitives for the Settings feature:
- A shared `LabelComponent` with optional hint support.
- A shared `NumberInputComponent` with a native numeric input, Tailwind styling, and change/blur outputs.

## Key decisions

- **Accessibility**: Use native `<label for>` and `<input>` with `id` wiring for an accessible name.
- **Styling**: Tailwind utility classes aligned with the existing app typography and input styling.
- **Events**: Emit `valueChange` on value updates and `blurChange` on blur for per-field persistence.
- **Validation**: Use native `min=0` and `max=999` attributes; no additional error UI.

## Files added

- `src/app/shared/label/label.component.ts`
- `src/app/shared/label/label.component.spec.ts`
- `src/app/shared/number-input/number-input.component.ts`
- `src/app/shared/number-input/number-input.component.spec.ts`

## How to test

Run only the shared component tests:

```bash
npm test -- --include='src/app/shared/**/*.spec.ts' --no-watch
```

