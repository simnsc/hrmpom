# Junie – Project Guidelines (pomodoro)

## Project overview

`pomodoro` is an Angular application (Angular `^21`) with Tailwind CSS.

Key ideas used in this codebase:

- **Signal-based state** for page/feature state (see stores like `src/app/pages/settings-page/settings-page.store.ts`).
- **Standalone components + router lazy-loading** (see `src/app/app.routes.ts`).
- **UI language is German**, but **code identifiers and documentation are English**.

## Tech stack (quick)

- Angular `^21` + TypeScript `~5.9`
- Tailwind CSS
- Testing via Angular CLI (`ng test`) and `vitest` is present as a dev dependency

## Repo orientation

- `src/app/pages/*` – routed pages (e.g. settings, timer, log)
- `src/app/features/*` – feature modules/adapters/models
- `agent-os/standards/*` – engineering standards (source of truth)

## Required reading before coding

Always read these standards first and follow them:

- Global
    - Global conventions: `agent-os/standards/global/conventions.md`
    - Coding style: `agent-os/standards/global/coding-style.md`
    - Commenting: `agent-os/standards/global/commenting.md`
    - Error handling: `agent-os/standards/global/error-handling.md`
    - Tech stack: `agent-os/standards/global/tech-stack.md`
    - Validation best practices: `agent-os/standards/global/validation.md`
- Frontend standards:
    - Angular: `agent-os/standards/frontend/angular.md`
    - Components: `agent-os/standards/frontend/components.md`
    - Accessibility: `agent-os/standards/frontend/accessibility.md`
    - CSS Styling: `agent-os/standards/frontend/css.md`
    - Responsive: `agent-os/standards/frontend/responsive.md`
- Testing standards: `agent-os/standards/testing/test-writing.md`
