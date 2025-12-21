# Implementation Report: Phase-end pause + explicit continue

## Summary
- Removed auto-advance behavior when the timer reaches 0.
- Added an overdue/pending state that is set when the timer finishes and cleared only after the user explicitly continues.
- Added a public `continueToNextPhase()` action to advance to the next phase and start it.

## Key Changes
- Updated `src/app/pages/timer-page/timer-page.store.ts`
  - Added `isOverdue` signal.
  - Replaced `advancePhaseAndStart()` listener with `onPhaseFinished()` which sets overdue and does not advance phases.
  - Implemented `continueToNextPhase()` to advance and restart.

## Tests
- Updated and extended `src/app/pages/timer-page/timer-page.store.spec.ts` to reflect manual phase advancing.

