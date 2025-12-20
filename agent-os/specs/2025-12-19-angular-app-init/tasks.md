# Task Breakdown: Angular App Initialization

## Overview
Total Tasks: 6

## Task List

### Project Initialization

#### Task Group 1: Angular CLI scaffold in repository root
**Dependencies:** None

- [ ] 1.0 Scaffold Angular app
  - [ ] 1.1 Initialize Angular 21 project in the repository root using official Angular CLI flow
    - Enable strict TypeScript type checking
    - Confirm Vite-based dev/build tooling is in place (Angular 21 default)
  - [ ] 1.2 Verify baseline app runs
    - `npm ci` (or `npm install`) succeeds in the repository root
    - `npm run dev` (or Angular equivalent) starts successfully

**Acceptance Criteria:**
- Angular project exists in the repository root
- Strict TypeScript is enabled
- Dev server starts and the default page renders

### Styling

#### Task Group 2: Tailwind CSS configuration
**Dependencies:** Task Group 1

- [ ] 2.0 Configure Tailwind CSS
  - [ ] 2.1 Install and wire Tailwind per official Angular + Tailwind docs for Vite
  - [ ] 2.2 Add a minimal Tailwind usage check
    - Use a small Tailwind class in the app shell to confirm it is compiled and applied

**Acceptance Criteria:**
- Tailwind is configured and usable in component templates
- A visible style change confirms Tailwind is active

### App Shell & Routing

#### Task Group 3: 3-tab navigation with lazy-loaded feature routes
**Dependencies:** Task Group 1

- [ ] 3.0 Build the initial routing and navigation shell
  - [ ] 3.1 Add router configuration for exactly 3 routes
    - Tabs: `Einstellungen`, `Wecker`, `Log`
    - Each route is lazy-loaded
  - [ ] 3.2 Create placeholder feature areas (no feature logic)
    - Standalone components
    - `ChangeDetectionStrategy.OnPush`
    - Minimal placeholders only
  - [ ] 3.3 Build a basic accessible tab navigation UI
    - Keyboard navigable
    - Clear active state
    - Align with WCAG AA / AXE expectations

**Acceptance Criteria:**
- App has exactly 3 navigable tabs
- Each tab route is lazy-loaded and renders a placeholder view
- Navigation is keyboard accessible and has an obvious active state

### Code Quality

#### Task Group 4: ESLint + Prettier
**Dependencies:** Task Group 1

- [ ] 4.0 Configure linting and formatting
  - [ ] 4.1 Configure ESLint with Angular rules
  - [ ] 4.2 Configure Prettier and ensure compatibility with ESLint
  - [ ] 4.3 Add/verify scripts for lint + format
    - `npm run lint`
    - `npm run format` (or `npm run prettier`)

**Acceptance Criteria:**
- Linting and formatting are configured and runnable via scripts
- No lint errors in the scaffolded and placeholder code

### Testing

#### Task Group 5: Vitest baseline and minimal coverage
**Dependencies:** Task Group 1

- [ ] 5.0 Configure unit testing with Vitest
  - [ ] 5.1 Initialize Vitest per Angular defaults/official guidance for the current Angular version
  - [ ] 5.2 Write 2-4 focused baseline tests
    - App shell renders
    - Router navigation loads one lazy route (smoke test)
  - [ ] 5.3 Ensure tests run via scripts
    - `npm test` (or `npm run test`)

**Acceptance Criteria:**
- Vitest is configured and runs in CI-friendly mode
- The 2-4 baseline tests pass

### Containerization (Development)

#### Task Group 6: Development Docker configuration
**Dependencies:** Task Group 1

- [ ] 6.0 Add Docker setup for consistent Node dev environment
  - [ ] 6.1 Add a Dockerfile (dev-focused) pinned to the intended Node version
  - [ ] 6.2 Add `docker-compose.yml` (or documented `docker run` commands) for local dev
    - Mount source
    - Expose dev server port
  - [ ] 6.3 Document dev workflow in a short README section
    - How to build/run the container
    - How to run lint/tests from container

**Acceptance Criteria:**
- Docker-based dev workflow runs the app from the repository root reliably
- Developer can run dev server and common scripts (lint/test) in the container
