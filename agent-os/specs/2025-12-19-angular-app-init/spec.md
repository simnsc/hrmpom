# Specification: Angular App Initialization

## Goal
Initialize the PomodoroApp Angular 21 frontend in the repository root directory using official Angular documentation and aligning with all global and frontend standards.

## User Stories
- As a developer, I want a correctly scaffolded Angular 21 app (Vite-based) so that we can implement roadmap features efficiently.
- As a developer, I want a 3-tab shell (Einstellungen, Wecker, Log) with lazy-loaded routes so that features can be developed independently.
- As a developer, I want formatting, linting, and unit testing wired up from day one so that quality is enforced consistently.

## Specific Requirements

**Angular CLI initialization (Angular 21, Vite)**
- Scaffold the app using the official Angular CLI workflow.
- Create the Angular project directly in the repository root directory 
- Ensure the default build/dev tooling is Vite-based (as per Angular 21 defaults).
- Enable strict TypeScript type checking.
- Use **SCSS** as the Angular project style format (instead of CSS).

**Project standards compliance (global + frontend)**
- Follow `agent-os/standards/global/*` conventions for naming, structure, and code quality.
- Follow `agent-os/standards/frontend/*` conventions for general frontend patterns and constraints.
- Follow `agent-os/standards/frontend/angular.md` for Angular-specific patterns and constraints.
- Ensure the initial app shell and components are built with accessibility in mind (WCAG AA / AXE pass expectation).

**Routing and 3-tab app shell**
- Provide a primary navigation with exactly 3 tabs: `Einstellungen`, `Wecker`, `Log`.
- Use Angular router for navigation.
- Implement lazy-loaded feature routes for each tab.
- Ensure each tab route renders a placeholder view/component (no feature logic yet).

**Standalone components + modern Angular patterns**
- Use standalone components throughout.
- Use `ChangeDetectionStrategy.OnPush` for components.
- Use signals for local state where needed (placeholders may require minimal/no state).
- Use native control flow (`@if`, `@for`, `@switch`) when templates require conditional or list rendering.
- Avoid `@HostBinding`/`@HostListener` by using `host` bindings when needed.

**Tailwind CSS setup**
- Install and configure Tailwind CSS following the official Tailwind docs for Vite: https://tailwindcss.com/docs/installation/using-vite
- Ensure Tailwind is usable in component templates for layout and basic styling.
- Ensure Tailwind integrates cleanly with the SCSS-based Angular style setup.

**Testing (Vitest)**
- Initialize unit testing using Vitest as the unit test framework.
- Ensure a baseline test run works and is wired into the project scripts.

**Linting and formatting (ESLint + Prettier)**
- Configure ESLint with Angular rules.
- Configure Prettier and ensure it is compatible with ESLint.
- Ensure formatting/linting can be run consistently via scripts.

**Docker (development-focused)**
- Provide a Docker configuration suitable for consistent Node version usage in development.
- Ensure the Docker approach aligns with the tech stack requirement for containerization.

## Visual Design
No visual assets were provided for this spec.

## Existing Code to Leverage

**`agent-os/product/tech-stack.md`**
- Defines required tooling choices (Angular 21, Vite, Tailwind, Vitest, ESLint, Prettier, Docker).
- Serves as the source of truth for stack alignment during initialization.

**`agent-os/standards/frontend/angular.md`**
- Defines Angular implementation constraints (standalone-only, lazy loading, signals, template guidelines, host bindings).
- Provides required defaults for component patterns used in the initial shell.

**`agent-os/standards/global/coding-style.md`**
- Defines global expectations for naming, file/function sizing, DRY/SRP, and maintaining clean code.

## Out of Scope
- Implementing actual Settings/Timer/Log functionality (placeholders only)
- Backend integration (no backend)
- E2E testing setup
- Production deployment configuration