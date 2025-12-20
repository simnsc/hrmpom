# Task Breakdown: Einstellungen-Tab

## Overview
Total Tasks: 18

## Task List

### Frontend Foundation (Shared UI)

#### Task Group 1: Shared UI Components (Label + Number Input)
**Dependencies:** None

- [x] 1.0 Shared UI components ready
  - [x] 1.1 Write 2-6 focused tests for shared components
    - Cover: renders label text, forwards `id/for`, disabled state, emits value changes
    - Verify `min=0` and `max=999` are applied on the number input
  - [x] 1.2 Create reusable `Label` component in shared directory
    - Props/Inputs: `for`, `text` (German), optional `hint`
    - Styling: Tailwind, match existing simple typography
  - [x] 1.3 Create reusable number input component in shared directory
    - Inputs: `id`, `label`, `value`, `min=0`, `max=999`, `disabled`
    - Events: `valueChange` (or equivalent) + blur event hook
    - Uses shared `Label` internally
  - [x] 1.4 Ensure shared component tests pass
    - Run ONLY the tests from 1.1

**Acceptance Criteria:**
- Shared `Label` and number input components exist and are reusable
- Number input uses native numeric input with `min=0` and `max=999`
- All labels/copy are German
- The 2-6 tests written in 1.1 pass

### Frontend State & Persistence

#### Task Group 2: Settings Persistence Adapter (LocalStorage via `StorageUtil`)
**Dependencies:** Task Group 1

- [x] 2.0 Settings persistence adapter implemented
  - [x] 2.1 Write 2-6 focused tests for the adapter
    - Cover: default values (25/5) when nothing stored
    - Cover: read/write for `workMinutes` and `breakMinutes`
  - [x] 2.2 Define Settings model/type
    - Fields: `workMinutes: number`, `breakMinutes: number`, `isLocked: boolean`
    - Defaults: `workMinutes=25`, `breakMinutes=5`, `isLocked=false`
  - [x] 2.3 Implement adapter interface
    - Methods (example): `load()`, `saveWorkMinutes(value)`, `saveBreakMinutes(value)`
    - Uses `StorageUtil.local` under the hood
    - Uses prefixed keys consistent with `StorageUtil`
  - [x] 2.4 Ensure adapter tests pass
    - Run ONLY the tests from 2.1

**Acceptance Criteria:**
- Adapter reads/writes settings through `StorageUtil` (no direct `localStorage` usage)
- Defaults are applied on first load
- The 2-6 tests written in 2.1 pass

#### Task Group 3: Settings Store (Signals-based)
**Dependencies:** Task Group 2

- [x] 3.0 Settings store implemented
  - [x] 3.1 Write 2-8 focused tests for store behavior
    - Cover: initial load populates store with defaults or stored values
    - Cover: updating a field updates state and delegates persistence on blur-triggered action
    - Cover: `isLocked` disables updates (no state changes while locked)
  - [x] 3.2 Create Settings store using Angular signals
    - State: `workMinutes`, `breakMinutes`, `isLocked`
    - API: `setWorkMinutes(value)`, `setBreakMinutes(value)`, `setLocked(value)`
    - API: `persistWorkMinutes()` / `persistBreakMinutes()` called by component on blur
  - [x] 3.3 Wire store to adapter
    - Store delegates to adapter for load + persistence
  - [x] 3.4 Ensure store tests pass
    - Run ONLY the tests from 3.1

**Acceptance Criteria:**
- Store uses signals and exposes a clear API for the component
- Store delegates persistence to adapter (store does not touch `StorageUtil` directly)
- When `isLocked=true`, the component can disable inputs and store refuses updates
- The 2-8 tests written in 3.1 pass

### Feature UI (Settings Tab)

#### Task Group 4: Settings Screen Integration
**Dependencies:** Task Groups 1-3

- [x] 4.0 Settings tab implemented end-to-end
  - [x] 4.1 Write 2-8 focused tests for Settings screen
    - Cover: renders two inputs with German labels
    - Cover: values reflect store state
    - Cover: blur persists per-field via store calls
    - Cover: locked hint is shown and inputs are disabled when `isLocked=true`
  - [x] 4.2 Replace placeholder `SettingsComponent` with Settings form
    - Uses shared number input component for both fields
    - German labels (e.g., `Arbeitsdauer (Minuten)`, `Pausendauer (Minuten)`)
  - [x] 4.3 Implement blur-driven persistence wiring
    - On blur of each input: call store persist method for that field
    - No save button, no reset/preset UI
  - [x] 4.4 Implement locked UI
    - Disable both inputs when `isLocked=true`
    - Show German hint: `Einstellungen sind während eines laufenden Timers gesperrt.`
  - [x] 4.5 Ensure Settings screen tests pass
    - Run ONLY the tests from 4.1

**Acceptance Criteria:**
- Settings tab shows exactly two number inputs (`workMinutes`, `breakMinutes`)
- Persistence occurs on blur per field
- UI is disabled and shows German hint when locked
- No preset/reset UI exists
- The 2-8 tests written in 4.1 pass

### Testing Review & Gap Analysis

#### Task Group 5: Feature Test Review (Minimal)
**Dependencies:** Task Groups 1-4

- [x] 5.0 Feature verification complete
  - [x] 5.1 Review tests from Task Groups 1-4 for redundancy and gaps
  - [x] 5.2 Add up to 6 additional strategic tests maximum (ONLY if needed)
    - Focus on critical workflow gaps only (e.g., persistence with existing stored values)
  - [x] 5.3 Run feature-specific tests only
    - Run ONLY tests related to Settings components/store/adapter

**Acceptance Criteria:**
- All Settings-feature tests pass
- Total added tests remain focused (no broad suite expansion)

## Execution Order
Recommended implementation sequence:
1. Shared UI components (Task Group 1)
2. Settings adapter (Task Group 2)
3. Settings store (Task Group 3)
4. Settings screen integration (Task Group 4)
5. Test review & final verification (Task Group 5)
