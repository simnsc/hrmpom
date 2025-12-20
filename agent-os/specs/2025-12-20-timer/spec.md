# Specification: Timer (Wecker) Komponente

## Goal
Eine einfache Timer-/Wecker-Komponente bereitstellen, die sekundengenau herunterzählt, Start/Pause/Fortsetzen/Stop unterstützt und die verbleibende Zeit als `mm:ss` darstellt – robust gegenüber Browser-Timer-Drosselung.

## User Stories
- Als Nutzer:in möchte ich einen Timer starten können, damit ich fokussiert eine definierte Zeit arbeiten kann.
- Als Nutzer:in möchte ich den Timer pausieren und später fortsetzen können, damit Unterbrechungen sauber abgebildet werden.
- Als Nutzer:in möchte ich den Timer stoppen können, damit ich den Lauf jederzeit abbrechen kann.

## Specific Requirements

**Timer-Store (State Management)**
- Der Timer besitzt einen dedizierten Store, der den kompletten Timer-State kapselt (z.B. `status`, `durationSeconds`, `remainingSeconds`, `endTimestampMs`).
- Store-API bietet Aktionen: `start(durationSeconds)`, `pause()`, `resume()`, `stop()`.
- Der Store ist die Single-Source-of-Truth für UI und ggf. weitere Features (z.B. Settings-Lock).
- Der Store stellt abgeleitete Readonly-Properties bereit (z.B. `isRunning`, `isPaused`, `formattedRemaining`).

**Starten**
- Ein Start setzt die Ziel-Dauer und initialisiert den Countdown.
- Bei Start wird ein eindeutiger „Endzeitpunkt“ berechnet, gegen den die verbleibende Zeit abgeleitet wird.
- Start aus einem laufenden Zustand ist definiert: entweder ignorieren oder als Neustart behandeln (Entscheidung in Implementierung; im UI klar kommunizieren).

**Pausieren & Fortsetzen**
- `pause()` friert den Countdown ein, ohne die Restzeit zu verlieren.
- Während Pause wird kein „Endzeitpunkt“ weiter heruntergezählt; Restzeit bleibt stabil.
- `resume()` setzt den Timer fort, indem ein neuer Endzeitpunkt aus Restzeit + aktueller Zeit berechnet wird.

**Stoppen**
- `stop()` beendet den Timerlauf vollständig.
- Nach Stop ist der State konsistent zurückgesetzt (z.B. `status = stopped`, `remainingSeconds = durationSeconds` oder `0` – Entscheidung in Implementierung/UX festlegen).

**Visueller Countdown (`mm:ss`)**
- Die Anzeige zeigt stets die verbleibende Zeit im Format `mm:ss` (mit führender Null, z.B. `02:05`).
- Bei `remainingSeconds <= 0` wird `00:00` dargestellt.
- UI-Controls spiegeln den Status: Start nur möglich wenn nicht laufend; Pause/Resume nur in passenden Zuständen; Stop nur wenn laufend oder pausiert.

**Sekundengenaue Logik + Throttling-Resistenz**
- Die verbleibende Zeit wird aus einer Referenzzeit abgeleitet (z.B. `nowMs` vs. `endTimestampMs`), nicht durch bloßes Inkrement/Dekrement pro Tick.
- Ticks dienen nur dazu, UI/State in sinnvollen Abständen zu aktualisieren; Berechnung nutzt aktuelle Zeitdifferenz.
- Tick-Planung ist an Sekunden-Grenzen ausgerichtet (z.B. „nächster Tick bei nächster vollen Sekunde“), sodass `mm:ss` stabil wirkt.
- Wenn Browser-Timer gedrosselt werden (Tab im Hintergrund, Sleep/Wakeup), korrigiert sich der Timer beim nächsten Tick automatisch anhand der Zeitdifferenz.

## Visual Design
[Keine Mockups vorhanden]

## Existing Code to Leverage

**`src/app/pages/timer-page/timer-page.component.ts`**
- Existiert bereits als Placeholder-Seite („Wecker“) und ist der natürliche Ort für die UI-Integration des neuen Timer-Stores.

**`src/app/pages/settings-page/settings-page.store.ts`**
- Dient als Referenz für ein Signal-basiertes Store-Pattern in Angular (private `signal`, public `asReadonly()`, klare Action-Methoden).
- Struktur (DI-Block, private/public Properties, Actions) kann für `TimerStore` übernommen werden.

**`src/app/features/settings/settings.adapter.ts` + `src/app/util/storage-util`**
- Zeigt das etablierte Adapter-/Storage-Pattern für Persistenz via LocalStorage.
- Optional nutzbar, falls Timer-Parameter/State später persistiert werden sollen (in diesem Spec nicht verpflichtend).

## Out of Scope
- Persistenz des laufenden Timers über Page-Reload hinweg.
- Audio-/Notification-Alarm bei Ablauf.
- Mehrere Timer parallel.
- UI/UX-Polish (Animationen, Sounds, Vibration, etc.).
- Pomodoro-Phasenlogik (Work/Break-Zyklen) über einen einzelnen Countdown hinaus.
