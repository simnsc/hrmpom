# Tech Stack

## Framework & Runtime
- **Application Framework:** Angular 21
- **Language:** TypeScript
- **Package Manager:** npm
- **Build Tool:** Vite

## Frontend
- **JavaScript Framework:** Angular 21 (Standalone Components)
- **CSS Framework:** Tailwind CSS
- **UI Components:** Native Angular Components mit Tailwind Styling

## State Management
- **Local State:** Angular Signals / RxJS
- **Persistence:** LocalStorage (Browser API)

## Architecture
- **Type:** Single Page Application (SPA)
- **Backend:** Keines (reine Frontend-App)
- **Data Storage:** LocalStorage für Persistenz

## Browser APIs
- **Notifications:** Notification API für Desktop-Benachrichtigungen
- **Storage:** LocalStorage API für Datenpersistenz

## Testing & Quality
- **Unit Tests:** Vitest (Angular Default seit v19)
- **E2E Tests:** Optional (Playwright oder Cypress)
- **Linting:** ESLint mit Angular-Regeln
- **Formatting:** Prettier

## Development
- **Dev Server:** Vite Dev Server
- **Hot Reload:** Vite HMR

## Containerization
- **Docker:** Dockerfile für konsistente Node-Version und einfaches Deployment
- **Dev Container:** Lokale Entwicklung mit korrekter Node-Version
- **Build:** Multi-stage Build für Production

## Deployment
- **Hosting:** Privater VServer (Demo-Zwecke)
- **Build Output:** Docker Image mit statischen HTML/CSS/JS Dateien
- **Webserver:** Apache mit VHosts (auf VServer)
