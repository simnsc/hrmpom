# Implementation Report: Overdue badge + UI message + continue button

## Summary
- Added a small “Überfällig” badge and explanatory text when the timer reaches 0.
- Added a “Fortsetzen” button that advances to the next phase (distinct from resume-from-pause).

## Key Changes
- Updated `src/app/features/time/time.component.ts`
  - Shows “Überfällig” badge when `TimerPageStore.isOverdue()` is true.
  - Shows hint text: “Timer ist abgelaufen. Mit Fortsetzen geht es weiter.”
  - Shows “Fortsetzen” button wired to `TimerPageStore.continueToNextPhase()`.

## Tests
- Updated `src/app/features/time/time.component.spec.ts` to cover:
  - Manual continue behavior for cycle progress tests
  - Overdue UI rendering + clicking “Fortsetzen”

