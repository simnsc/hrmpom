# Specification: Overdue Timer Marker + Desktop Notifications

## Goal
Ensure users never miss phase endings by pausing at 0 with an overdue marker and simple UI text, with desktop notifications when the tab is not visible.

## User Stories
- As a software developer, I want the timer to pause at phase end so that I don’t miss breaks or work transitions.
- As a user, I want a desktop notification when the app is in the background so that I still get notified.

## Specific Requirements

**Pause at phase end (no native alerts)**
- When the countdown reaches 0, the timer pauses/stops at 0 (no automatic phase advance).
- Do NOT use native browser `alert()` dialogs.
- The next phase starts only after the user explicitly clicks “Fortsetzen”.
- This applies to all phases (work, break, long break).

**Background/hidden-tab desktop notification**
- When a phase ends and `document.visibilityState !== 'visible'`, show a desktop notification (text-only).
- Do not repeat notifications; one desktop notification per phase-end event.

**Overdue visual marker (badge)**
- When a phase has ended (timer at 0) and the user has not continued yet, display a small “Überfällig” badge in the timer UI.
- Show a simple UI text message in the timer area explaining that the user can continue with “Fortsetzen”.
- The badge/message clear immediately after the user clicks “Fortsetzen” and the next phase starts.
- Styling should match the existing Tailwind-based UI and remain unobtrusive.

**Notification permission flow**
- Request Notification permission when the user starts the timer (either via “Start” in the timer card or “Start” on a task).
- If permission is denied, continue without desktop notifications (no errors shown to the user).
- Do not block timer start on permission (permission request is best-effort).

**Text content**
- UI text should include the phase label (and optionally the active task title if available).
- Desktop notification content is text-only (no actions).

**State/architecture placement**
- Phase-end detection must reuse the existing timer finished callback mechanism (no duplicate timers).
- The “pending alert / overdue” state should live in the timer orchestration layer (same layer that owns phase transitions).

**Accessibility**
- The overdue badge must not break keyboard navigation and should not remove existing focus styles.
- Ensure important timer text remains accessible (existing `aria-live` usage should keep working).

**Testing**
- Add unit tests to verify: phase does not advance until acknowledgement; overdue state is set/cleared correctly; background case triggers notification behavior (as a unit-tested abstraction).

## Visual Design
No visual assets provided.

## Existing Code to Leverage

**`src/app/features/time/time.store.ts`**
- Provides `onFinished()` callback when the timer reaches 0 and manages `status: 'finished'`.
- Reuse this callback for phase-end handling (alert/notification) rather than adding new scheduling logic.

**`src/app/pages/timer-page/timer-page.store.ts`**
- Owns phase transitions and currently auto-advances on `timeStore.onFinished()`.
- Update this layer to stop/pause at phase end and gate phase transitions behind explicit “Fortsetzen”, and to own the overdue state.

**`src/app/features/time/time.component.ts`**
- Provides the timer “Start” button that calls `TimerPageStore.start()`.
- Use this as one of the start entry points for notification permission requests.

**`src/app/features/tasks/tasks.component.ts`**
- Starts the timer when starting a task (`TimerPageStore.start()`), and already uses native dialogs (`prompt`, `confirm`).
- Use this as the other start entry point and as an established pattern for native dialogs.

## Out of Scope
- Sound alarms
- Snooze / repeat reminders
- Notification action buttons (Stop/Snooze)
- Push notifications outside the browser
- A settings toggle to enable/disable notifications
