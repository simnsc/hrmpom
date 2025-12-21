# Implementation Report: Desktop notifications + permission flow

## Summary
- Added best-effort Notification permission request when starting the timer.
- Added a desktop notification when a phase ends while the tab is not visible.

## Key Changes
- Updated `src/app/pages/timer-page/timer-page.store.ts`
  - Added `requestNotificationPermissionBestEffort()` called from `start()`.
  - Added `notifyPhaseEndedIfHidden()` called at phase end.
  - Notification is only created when `document.visibilityState !== 'visible'` and permission is `granted`.

## Tests
- Added/updated unit tests in `src/app/pages/timer-page/timer-page.store.spec.ts`:
  - Permission request on start
  - Desktop notification when phase ends and tab is hidden

