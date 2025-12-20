# Implementation: Task Group 3 — Settings Store (Signals-based)

## Summary

Implemented a signal-based `SettingsStore` that:
- Loads initial settings from the adapter.
- Exposes signals for `workMinutes`, `breakMinutes`, and `isLocked`.
- Refuses edits while locked.
- Persists per-field on explicit persist calls (intended to be triggered by blur events in the UI).

## Key decisions

- **Signals-first**: Store state uses Angular signals and exposes a small, explicit API.
- **Adapter boundary**: The store never touches `StorageUtil` directly; it delegates to the adapter.
- **Locked behavior**: Locking prevents state updates for the editable fields; locking itself remains settable.

## Files added

- `src/app/features/settings/store/settings.store.ts`
- `src/app/features/settings/store/settings.store.spec.ts`

## How to test

Run only the store tests:

```bash
npm test -- --include='src/app/features/settings/store/*.spec.ts' --no-watch
```

