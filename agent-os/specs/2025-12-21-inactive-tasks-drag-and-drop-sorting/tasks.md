# Task Breakdown: Inactive Tasks Drag & Drop Sorting

## Overview
Total Tasks: 8

## Task List

### Frontend (State + Persistence)

#### Task Group 1: Reorder logic in store + persist via existing adapter
**Dependencies:** None

- [x] 1.0 Add reorder capability to `TasksStore`
  - [x] 1.1 Write 2-6 focused unit tests for reordering + persistence
    - Reordering inactive items updates store order as expected
    - Reordering persists via `TasksAdapter.saveAll` (LocalStorage)
    - Reordering does not affect `activeTaskId` and never reorders the active task
  - [x] 1.2 Implement a store method to apply an “inactive-list reorder” to the underlying `tasks[]`
    - Input: previousIndex/newIndex relative to `visibleTasks` (inactive list)
    - Must map the reorder back onto the full `tasks[]` while keeping the active task in place
    - Must call `tasksAdapter.saveAll(nextTasks)` after reordering
  - [x] 1.3 Ensure Task Group 1 tests pass
    - Run ONLY the tests written in 1.1

**Acceptance Criteria:**
- Inactive list reorder results in a deterministic `tasks[]` order
- Active task is never moved by reorder
- New order is persisted via existing adapter (LocalStorage)
- The 2-6 tests written in 1.1 pass

### Frontend (UI / Interaction)

#### Task Group 2: Add Angular CDK Drag & Drop to inactive task list with drag handle
**Dependencies:** Task Group 1

- [x] 2.0 Implement drag & drop UI for inactive tasks
  - [x] 2.1 Write 2-5 focused unit tests for UI wiring (keep minimal)
    - Task list renders a drag handle per inactive task item
    - Dropping triggers the store reorder method with correct indices (smoke-level)
  - [x] 2.2 Add Angular CDK DragDrop dependency and integrate with standalone components
    - Add `@angular/cdk` (drag-drop) to the project
    - Import the required CDK directives/modules in the task list component
  - [x] 2.3 Update `app-task-list` template to use a CDK drop list over inactive tasks
    - Drag & drop applies only to the list rendered from `visibleTasks()`
    - No cross-list dragging
  - [x] 2.4 Add an explicit drag handle UI in `app-task-item`
    - Handle must be keyboard-focusable and have an accessible name (e.g. `aria-label="Aufgabe verschieben"`)
    - Must not interfere with existing actions (toggle solved, start, delete)
  - [x] 2.5 Wire drop event to store reorder method
    - Persist happens as part of the store method (Task Group 1)
  - [x] 2.6 Ensure Task Group 2 tests pass
    - Run ONLY the tests written in 2.1

**Acceptance Criteria:**
- User can drag & drop to reorder inactive tasks in the UI
- Drag is possible only via the explicit handle (not the whole row)
- Active task remains separate and unaffected
- Drop triggers persistence (order survives reload)
- The 2-5 tests written in 2.1 pass

### Testing

#### Task Group 3: Test review & targeted gap fill
**Dependencies:** Task Groups 1-2

- [x] 3.0 Review existing tests and fill critical gaps only
  - [x] 3.1 Review the tests added in Task Groups 1-2
  - [x] 3.2 Add up to 6 additional strategic tests maximum (ONLY if a critical gap remains)
    - Focus on the primary user flow: reorder inactive tasks → reload → order persists
  - [x] 3.3 Run feature-specific tests only
    - Run ONLY tests related to this feature (from 1.1, 2.1, and 3.2 if any)

**Acceptance Criteria:**
- Feature’s primary user workflow is covered by tests
- No more than 6 additional tests added in this phase
- All feature-specific tests pass

## Execution Order

Recommended implementation sequence:
1. Frontend (State + Persistence) — Task Group 1
2. Frontend (UI / Interaction) — Task Group 2
3. Testing — Task Group 3

