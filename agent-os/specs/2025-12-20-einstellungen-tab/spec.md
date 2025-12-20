# Specification: Einstellungen-Tab

## Goal
Provide a simple Settings tab to configure work and break durations, persisted locally and locked while a timer is active.

## User Stories
- As a developer, I want to set my work and break durations so that my Pomodoro timer matches my preferred rhythm.
- As a developer, I want my settings to persist automatically so that I don’t need to reconfigure them each time I open the app.

## Specific Requirements

**Settings screen content**
- The Settings tab displays exactly two numeric inputs: `workMinutes` and `breakMinutes`.
- All user-facing labels are German (e.g., title, field labels, hints).

**Defaults**
- On first launch (no stored values), default to `workMinutes=25` and `breakMinutes=5`.
- A “preset” exists conceptually (25/5) but there is no explicit reset button or preset selector.

**Input behavior and validation (simple)**
- Use a numeric input UI with `min=0` and `max=999` for both values.
- No additional validation/error UI is implemented (no inline error messages).
- Break duration may be `0`.

**Persistence on blur**
- Persist each value when the respective input loses focus (on blur).
- Persistence is per-field; editing `workMinutes` does not require changing `breakMinutes` (and vice versa).

**Locked state**
- When `isLocked=true`, both inputs are disabled.
- The locked state is part of Settings state for now (not derived automatically yet).
- The UI shows a short German hint when locked (e.g., “Einstellungen sind während eines laufenden Timers gesperrt.”).

**State management via signals store**
- Introduce a dedicated Settings store holding `workMinutes`, `breakMinutes`, and `isLocked`.
- The Settings component reads state from the store and pushes user updates to the store.

**Adapter-based persistence**
- The store does not directly read/write LocalStorage.
- The store delegates persistence to a Settings persistence adapter.
- The initial adapter implementation uses the existing `StorageUtil` for LocalStorage access.

**Reusable shared UI components**
- Create a reusable number input component in a shared directory for consistent styling and behavior.
- Create a reusable label component in a shared directory, used by the number input and the Settings screen.

## Visual Design
No visual assets provided.

## Existing Code to Leverage

**`src/app/util/storage-util.ts` (`StorageUtil`)**
- Provides safe LocalStorage access with a project-wide key prefix.
- Supports typed read/write patterns (e.g., numbers) that can be reused by the Settings persistence adapter.

**`src/app/layout/header/header.component.ts` (tab navigation styling)**
- Defines the existing tab navigation layout and interaction patterns.
- Provides German tab labels already and should remain consistent with Settings UI copy.

**`src/app/features/settings/settings.component.ts` (Settings entry point)**
- Current placeholder for the Settings tab.
- Should be extended to host the Settings form and connect to the Settings store.

## Out of Scope
- Long breaks, cycles, or advanced Pomodoro configuration.
- Notification permissions UI.
- Sound selection.
- Themes.
- Import/export of settings.
- Dedicated error display/validation state management.
- Any backend/API implementation (adapter is LocalStorage-based for now).
