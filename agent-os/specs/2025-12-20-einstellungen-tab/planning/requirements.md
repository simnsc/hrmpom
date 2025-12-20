# Spec Requirements: Einstellungen-Tab

## Initial Description
**Feature:** Einstellungen-Tab — Formular zur Konfiguration von Arbeits- und Pausendauer mit Validierung; Einstellungen werden gesperrt sobald Timer aktiv ist.

## Requirements Discussion

### First Round Questions

**Q1:** I assume the Settings tab is a simple form with two numeric inputs: Work duration (minutes) and Break duration (minutes). Is that correct, or do you want presets (e.g., 25/5, 50/10) as well?
**Answer:** Yes. Presets are 25/5.

**Q2:** I’m assuming basic validation like: required, integers only, and a sensible range (e.g., work 1–180, break 1–60). Is that correct, or do you want different constraints (including allowing 0 for break)?
**Answer:** Correct. 0 is also allowed for break.

**Q3:** When the timer is active, I assume settings should become read-only/disabled (inputs + save/reset buttons) and show a short hint like “Settings locked while timer is running.” Is that the intended behavior, or should users still be able to edit but only apply changes after stopping?
**Answer:** Disabled if timer is active.

**Q4:** I assume changes should be explicitly saved (a Save button), not auto-saved on each keystroke. Is that correct, or do you want instant persistence?
**Answer:** Persist on leaving/blur the input.

**Q5:** For default values on first launch, I assume 25 minutes work and 5 minutes break. Is that fine, or do you prefer different defaults?
**Answer:** Correct.

**Q6:** Should the Settings tab include anything else now (e.g., long break duration, number of cycles before long break), or is it strictly just work/break durations for this scope?
**Answer:** Just work/break.

**Q7:** What is explicitly out of scope for this Settings feature (e.g., notification permissions UI, sound selection, themes, long breaks, import/export settings)?
**Answer:** Yes.

### Existing Code to Reference

**Similar Features Identified:**
- Feature: Reusable number input component - Path: `shared/input-number/` (new shared directory component requested)
- Feature: Reusable label component - Path: `shared/label/` (new shared directory component requested)
- Feature: LocalStorage persistence adapter using existing util - Path: `src/app/util/storage-util.ts`

Components to potentially reuse: Use `StorageUtil` for LocalStorage access via an adapter.

Backend logic to reference: No backend; adapter pattern should allow later replacement (e.g., HTTP implementation).

### Follow-up Questions

**Follow-up 1:** Presets (25/5): Do you want a single “Reset to preset” action (sets work=25, break=5), or do you want a small preset selector (currently only 25/5, but potentially expandable later)?
**Answer:** No reset action.

**Follow-up 2:** Persist on blur: When a value is invalid on blur (e.g., empty, non-integer, out of range), should we (a) block persistence and show an inline error while keeping the last valid value in the store/localStorage, or (b) coerce/clamp?
**Answer:** Use number input with min 0 and max 999; make it simple.

**Follow-up 3:** Store details / locking: What shape do you want, and who persists to LocalStorage?
**Answer:** `workMinutes`, `breakMinutes`, `isLocked` (later derived from timer; at the moment not derived). No errors. Store is not responsible for reading/writing to LocalStorage; it delegates to an adapter. Adapter reads/writes from LocalStorage (later adapter can be replaced by HTTP implementation).

## Visual Assets

### Files Provided:
No visual assets provided.

## Requirements Summary

### Functional Requirements
- Settings tab contains two numeric inputs: `workMinutes` and `breakMinutes`.
- Default values: work `25`, break `5` on first launch.
- Preset: `25/5` exists as a concept, but **no reset action** is required.
- Settings persistence occurs on input blur (leaving the input).
- Inputs are disabled when the timer is active / settings are locked.
- Validation kept simple via numeric inputs with `min=0` and `max=999`.

### Reusability Opportunities
- Create a reusable number input UI component in a shared directory.
- Create a reusable label component in a shared directory.
- Use Angular signals.
- Use a settings store that holds state and communicates with the Settings component.
- Store delegates persistence to an adapter; adapter uses existing `StorageUtil` for LocalStorage.

### Scope Boundaries
**In Scope:**
- Einstellungen-Tab UI (work/break inputs)
- Simple min/max validation via number inputs
- Locking (disabled UI) when timer is active
- Persisting settings on blur via adapter -> LocalStorage
- Shared reusable components (number input + label)
- Settings store state: `workMinutes`, `breakMinutes`, `isLocked`

**Out of Scope:**
- Long breaks / cycles
- Notification permissions UI
- Sound selection
- Themes
- Import/export settings
- Error display / validation error state management (explicitly “no errors”)

### Technical Considerations
- Angular 21 standalone components; Tailwind CSS for styling.
- State via signals.
- Persistence via adapter abstraction (LocalStorage now via `StorageUtil`, replaceable later).
- `isLocked` is stored explicitly for now (not derived yet).
