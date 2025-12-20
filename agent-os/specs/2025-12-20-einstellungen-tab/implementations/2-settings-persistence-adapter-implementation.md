# Implementation: Task Group 2 — Settings Persistence Adapter (LocalStorage via StorageUtil)

## Summary

Implemented a settings persistence adapter that reads/writes work/break minutes via `StorageUtil.local`, applying defaults when no values are stored.

## Key decisions

- **No direct LocalStorage usage**: All persistence goes through `StorageUtil` to keep the access pattern consistent and replaceable.
- **Defaults**: When storage keys are missing, apply `25/5` defaults.
- **Keying**: Adapter uses unprefixed keys; `StorageUtil` applies the global `pom_` prefix.

## Files added

- `src/app/features/settings/model/settings.model.ts`
- `src/app/features/settings/adapter/settings.adapter.ts`
- `src/app/features/settings/adapter/settings.adapter.spec.ts`

## How to test

Run only the adapter tests:

```bash
npm test -- --include='src/app/features/settings/adapter/*.spec.ts' --no-watch
```

