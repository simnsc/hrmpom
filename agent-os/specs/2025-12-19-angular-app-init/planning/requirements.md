# Spec Requirements: Angular App Initialization

## Initial Description
Initialize the whole Angular app using official Angular documentation. Respect the standards especially all the global and frontend standards.

## Requirements Discussion

### First Round Questions

**Q1:** I assume we should use the official Angular CLI (`ng new`) to scaffold the project with Angular 21, Vite as the build tool, and standalone components as default. Is that correct, or would you prefer a different initialization approach?
**Answer:** Yes, use Angular CLI with Angular 21 and Vite.

**Q2:** I'm thinking the app should be created in a `frontend/` or `app/` subdirectory within the project root. Should we use `frontend/`, `app/`, or place it directly in the project root?
**Answer:** Use `app/` directory.

**Q3:** I assume we should configure Tailwind CSS during initialization following the official Angular + Tailwind setup guide. Is that correct?
**Answer:** Yes.

**Q4:** For testing, the tech-stack specifies Vitest. Should we configure Vitest during initial setup, or handle that in a separate step?
**Answer:** Initialize Vitest during setup.

**Q5:** I assume we should set up ESLint and Prettier as part of the initial configuration for code quality. Is that correct?
**Answer:** Yes.

**Q6:** For the 3-tab structure (Einstellungen/Settings, Wecker/Timer, Log), should we create placeholder components during initialization, or just set up the basic app shell?
**Answer:** Yes, create placeholder components with lazy routing.

**Q7:** Is there anything specific you want to exclude from the initial setup (e.g., skip routing, skip certain configurations)?
**Answer:** No exclusions.

### Existing Code to Reference
No similar existing features identified for reference.

### Follow-up Questions
None required.

## Visual Assets

### Files Provided:
No visual assets provided.

### Visual Insights:
N/A

## Requirements Summary

### Functional Requirements
- Initialize Angular 21 application using official Angular CLI
- Use Vite as the build tool (Angular default since v17+)
- Place application in root project directory
- Configure standalone components (default in Angular 20+)
- Use **SCSS** as the Angular project style format (instead of CSS)
- Set up 3-tab navigation structure:
  - Einstellungen (Settings) tab
  - Wecker (Timer) tab
  - Log tab
- Implement lazy loading for feature routes
- Create placeholder components for each tab

### Technical Requirements (from Standards)

#### Angular Standards (from agent-os/standards/frontend/angular.md)
- Use strict TypeScript type checking
- Always use standalone components (do NOT set `standalone: true` - it's default in Angular v20+)
- Use signals for state management
- Implement lazy loading for feature routes
- Use `host` object instead of `@HostBinding`/`@HostListener` decorators
- Use `NgOptimizedImage` for static images
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in components
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Prefer Reactive forms over Template-driven forms
- Use `class` bindings instead of `ngClass`
- Use `style` bindings instead of `ngStyle`
- Use native control flow (`@if`, `@for`, `@switch`)
- Use `inject()` function instead of constructor injection
- Use `providedIn: 'root'` for singleton services

#### Global Coding Standards (from agent-os/standards/global/coding-style.md)
- Consistent naming conventions
- Automated formatting via ESLint/Prettier
- Meaningful, descriptive names
- Small, focused functions
- Remove dead code
- DRY principle
- Single Responsibility Principle
- Keep files under ~300 lines
- Keep functions under ~50 lines
- Limit nesting depth

#### Tech Stack Requirements (from agent-os/product/tech-stack.md)
- Angular 21 with Standalone Components
- Vite as build tool
- Tailwind CSS for styling
- SCSS as the project style format (Angular CLI style option)
- Angular Signals / RxJS for state management
- LocalStorage for persistence
- Vitest for unit testing
- ESLint with Angular rules
- Prettier for formatting
- Docker for containerization

### Reusability Opportunities
- None identified (greenfield project)

### Scope Boundaries

**In Scope:**
- Angular CLI project initialization with Angular 21
- Vite build configuration
- Tailwind CSS setup
- Vitest testing framework setup
- ESLint and Prettier configuration
- Basic app shell with routing
- 3 placeholder feature components with lazy loading:
  - SettingsComponent (Einstellungen)
  - TimerComponent (Wecker)
  - LogComponent (Log)
- Tab navigation structure
- Docker configuration for development

**Out of Scope:**
- Actual feature implementation (handled in subsequent roadmap items)
- Backend integration (none required per tech-stack)
- E2E testing setup (optional per tech-stack)
- Production deployment configuration
