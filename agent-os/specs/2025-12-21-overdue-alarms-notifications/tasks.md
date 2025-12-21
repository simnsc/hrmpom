# Task Breakdown: Overdue Timer Marker + Desktop Notifications

## Overview
Total Tasks: 9

## Task List

### Frontend (Timer State + Phase Orchestration)

#### Task Group 1: Pause at phase end + explicit “Fortsetzen” to advance phase
**Dependencies:** None

- [x] 1.0 Implement phase-end pause + manual continue
  - [x] 1.1 Write 2-7 focused unit tests for timer orchestration changes
    - Timer does not auto-advance phase when `TimeStore` finishes
    - “Overdue” state becomes true when remaining time reaches 0
    - Clicking “Fortsetzen” advances to the next phase and starts the timer
    - Overdue state clears on continue
    - Works for all phases (work/break/longBreak) at least with 2 representative cases
  - [x] 1.2 Update `TimerPageStore` to stop auto-advance on `timeStore.onFinished()`
    - Replace auto `advancePhaseAndStart()` with: set an overdue/pending state and do not start next phase
    - Keep phase selection logic (`getNextPhase`) reusable for the manual continue action
  - [x] 1.3 Add a store action to “continue to next phase”
    - Advance to next phase, apply duration, start timer
    - Clear overdue/pending state
  - [x] 1.4 Ensure Task Group 1 tests pass
    - Run ONLY the tests written in 1.1

**Acceptance Criteria:**
- Timer stops/pauses at 0 and does not auto-advance
- “Fortsetzen” advances to the next phase and restarts the timer
- Overdue state is set at phase end and cleared on continue
- The 2-7 tests written in 1.1 pass

### Frontend (Notifications + Browser APIs)

#### Task Group 2: Notification permission on start + desktop notification on hidden tab
**Dependencies:** Task Group 1

- [x] 2.0 Implement notification behavior aligned to requirements
  - [x] 2.1 Write 2-6 focused unit tests for notification flow (mock Notification + visibility)
    - Permission request is triggered on timer start entry points
    - When phase ends and tab is hidden (`document.visibilityState !== 'visible'`), a notification is shown once
    - If permission denied/unavailable, no errors are thrown and app continues
  - [x] 2.2 Implement “request permission on start” in the shared start path
    - Ensure both start entry points are covered (timer Start + task Start)
    - Do not block timer start on permission result
  - [x] 2.3 Implement “notify on phase end when hidden”
    - Trigger once per phase-end event (no repeats)
    - Text-only notification (phase label, optional active task title)
  - [x] 2.4 Ensure Task Group 2 tests pass
    - Run ONLY the tests written in 2.1

**Acceptance Criteria:**
- Permission request happens when starting via timer or task
- Desktop notification shows once per phase end only when tab is hidden
- Denied/unavailable notifications do not break timer behavior
- The 2-6 tests written in 2.1 pass

### Frontend (UI)

#### Task Group 3: Overdue badge + simple text message in timer UI
**Dependencies:** Task Groups 1-2

- [x] 3.0 Add overdue UI affordances
  - [x] 3.1 Write 2-5 focused unit tests for the timer UI
    - Badge and message render only when overdue/pending state is true
    - “Fortsetzen” button is shown only when overdue/pending state is true
    - Clicking “Fortsetzen” calls the store action to advance phase
  - [x] 3.2 Update `TimeComponent` to display
    - A small “Überfällig” badge when overdue
    - A short German hint text (e.g. “Timer ist abgelaufen. Mit Fortsetzen geht es weiter.”)
    - A “Fortsetzen” action for phase-continue (distinct from resume-from-pause)
  - [x] 3.3 Ensure styling matches existing Tailwind UI and remains unobtrusive
  - [x] 3.4 Ensure Task Group 3 tests pass
    - Run ONLY the tests written in 3.1

**Acceptance Criteria:**
- Overdue badge + text appear at phase end and disappear on continue
- User can continue to next phase via “Fortsetzen”
- The 2-5 tests written in 3.1 pass

### Testing

#### Task Group 4: Test review & targeted gap fill
**Dependencies:** Task Groups 1-3

- [x] 4.0 Review tests and fill critical gaps only
  - [x] 4.1 Review the tests added in Task Groups 1-3 for redundancy and missing critical flows
  - [x] 4.2 Add up to 6 additional strategic tests maximum (ONLY if a critical gap remains)
    - Focus on the primary workflow: start → phase ends (0) → overdue UI → continue → next phase starts
    - Include one background-case smoke test (hidden tab triggers notification) if not already covered
  - [x] 4.3 Run feature-specific tests only
    - Run ONLY tests related to this feature (from 1.1, 2.1, 3.1, and 4.2 if any)

**Acceptance Criteria:**
- Feature’s primary user workflow is covered by tests
- No more than 6 additional tests added in this phase
- All feature-specific tests pass

## Execution Order
Recommended implementation sequence:
1. Timer orchestration + state (Task Group 1)
2. Notifications + permission flow (Task Group 2)
3. Timer UI (badge/text/continue) (Task Group 3)
4. Test review & final verification (Task Group 4)

