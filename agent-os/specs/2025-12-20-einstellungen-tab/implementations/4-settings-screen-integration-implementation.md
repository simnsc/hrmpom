# Implementation: Task Group 4 — Settings Screen Integration

## Summary

Replaced the placeholder Settings view with an end-to-end Settings form that:
- Renders exactly two numeric inputs (`workMinutes`, `breakMinutes`) with German labels.
- Updates store state via `SettingsStore`.
- Persists each field on blur (per-field persistence, no save button).
- Disables inputs and shows a German hint when `isLocked=true`.

## Key decisions

- **No reset/preset UI**: Defaults exist conceptually (25/5) but no reset button is rendered.
- **Simple validation**: The UI relies on the numeric input and min/max attributes, with no extra error UI.

## Files changed/added

- Updated: `src/app/features/settings/settings.component.ts`
- Added: `src/app/features/settings/settings.component.spec.ts`

## How to test

Run only the Settings screen tests:

```bash
npm test -- --include='src/app/features/settings/settings.component.spec.ts' --no-watch
```

