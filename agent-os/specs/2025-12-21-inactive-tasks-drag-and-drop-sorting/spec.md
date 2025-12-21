# Specification: Inactive Tasks Drag & Drop Sorting

## Goal
Enable users to reorder **inactive tasks** via drag & drop and persist that order in LocalStorage using the existing storage utilities.

## User Stories
- As a software developer, I want to reorder my inactive tasks so that I can prioritize what I’ll do next.
- As a user, I want my manually sorted order to persist across reloads so that my backlog stays consistent.

## Specific Requirements

**Inactive-only drag & drop sorting**
- Drag & drop applies **only** to the inactive task list (i.e., tasks shown in `app-task-list`, excluding the active task).
- The active task must not be draggable and must not be reorderable from this list.
- Reordering happens only within the inactive list (no cross-list dragging).
- Use an explicit drag handle per task item (no “drag anywhere on the row”).

**Persist order via existing tasks persistence**
- Persist the new order to LocalStorage using the existing adapter pattern and `StorageUtil`.
- The persisted representation should continue to be the ordered tasks array; no change to the “standard sorting” behavior beyond the user’s manual reorder.
- Persist immediately after a successful drop/reorder interaction.

**Keep existing behavior unchanged**
- Do not change the default ordering rules for tasks (no new automatic sorting).
- Do not introduce fixed/locked inactive tasks (all inactive tasks are reorderable).
- Do not introduce new task states, filters, or groupings as part of this feature.

**UI integration**
- Add a visible drag handle control in each inactive task item.
- The drag handle must be visually distinct and not interfere with existing actions (toggle solved, start, delete).
- Styling should match the existing Tailwind-based UI.

**Implementation approach**
- Use Angular’s recommended drag & drop solution (Angular CDK DragDrop) and integrate it with standalone components.
- Update the tasks store state in a single, predictable place (store method) and re-use the existing persistence flow (adapter `saveAll`).

**Accessibility**
- The drag handle must be a keyboard-focusable control with an accessible name (e.g. `aria-label` describing “Aufgabe verschieben”).
- Ensure all existing controls remain keyboard accessible with visible focus states.
- Avoid introducing excessive motion; keep drag animations minimal.

**Testing**
- Add/extend unit tests to cover reordering and persistence (store + adapter/localStorage).
- Verify reordering does not affect the active task selection logic and does not allow deleting the active task (existing invariant).

## Visual Design
No visual assets provided.

## Existing Code to Leverage

**Tasks list and “inactive” definition**
- `src/app/features/tasks/tasks.component.ts`
- `src/app/features/tasks/tasks.component.html`
- `src/app/pages/timer-page/timer-page.component.html`

**Tasks state + persistence**
- `src/app/features/tasks/tasks.store.ts`
- `src/app/features/tasks/tasks.adapter.ts`
- `src/app/util/storage-util.ts`

**Task item UI**
- `src/app/features/task-item/task-item.component.html`
- `src/app/features/task-item/task-item.component.ts`

## Out of Scope
- Sorting active tasks (only inactive tasks are reorderable)
- Changing the default/standard ordering logic outside of user-initiated reorder
- Introducing fixed/locked inactive tasks
- Introducing new task statuses (e.g. “archived”), filters, or grouping

