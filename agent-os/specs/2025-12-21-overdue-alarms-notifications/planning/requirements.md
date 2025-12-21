# Spec Requirements: Overdue Alarms + Browser/Desktop Notifications

## Initial Description
Überfällige Wecker markieren und Meldung im Browserfenster anzeigen. Falls Browserfenster minimiert ist, Desktop-Notifications anzeigen.

## Requirements Discussion

### First Round Questions

**Q1:** Ich nehme an: „überfällig“ bedeutet „Countdown ist bei 0 angekommen und läuft (oder bleibt) danach weiter, bis der Nutzer reagiert“. Gilt das für Arbeits- und Pausenphase, oder nur für Arbeitsphase?  
**Answer:** ja

**Q2:** Ich nehme an, wir markieren UI-seitig mindestens die aktuelle Phase/den Timer und (falls vorhanden) die aktive Aufgabe mit einem klaren Badge wie „Überfällig“ + Warnfarbe. Soll das nur die aktive Aufgabe betreffen oder auch „wartende“ Aufgaben?  
**Answer:** einen kleinen badge machen

**Q3:** Für die Meldung im Browserfenster: Ich würde eine nicht-blockierende In-App-Meldung (Banner/Toast) anzeigen und zusätzlich optional den Tab-Titel kurz anpassen (z.B. „Überfällig: [Task]“), damit man es im Tab sieht. Passt das, oder soll es ein klassisches `alert()` sein (blockierend)?  
**Answer:** kein native alert. nur marker + einfacher text. der timer hält dann an und der user kann mit fortsetzen weitermachen.

**Q4:** Für „Browserfenster minimiert“ nehme ich als robuste Heuristik: Tab ist nicht sichtbar (`document.visibilityState !== 'visible'`). Reicht das (minimiert / Hintergrund / anderer Tab), oder soll es nur bei wirklich minimiertem Fenster feuern (was browserseitig schwer exakt zu erkennen ist)?  
**Answer:** ja reicht aus

**Q5:** Wie oft soll benachrichtigt werden: einmal pro Überfällig-Ereignis (Default), oder wiederholt alle X Minuten bis bestätigt/gestoppt?  
**Answer:** einmal wenn der timer auf 0 geht. dann bestatigt der user und es geht weiter. dann wieder wenn er auf 0 geht und so weiter

**Q6:** Was soll die Notification beinhalten: nur Text (Taskname + Phase), oder auch Interaktionen (z.B. „Stop“, „Snooze“ – eingeschränkt je nach Browser)?  
**Answer:** nur text

**Q7:** Permission-Flow: Ich nehme an, wir fragen die Desktop-Notification-Berechtigung erst dann an, wenn der User das Feature aktiv nutzen will (z.B. beim ersten Überfällig-Fall oder via Toggle in Einstellungen). Soll es einen expliziten Schalter in Einstellungen geben?  
**Answer:** desktop permission wird abgeragt wenn man auf start klickt entweder auf start imt task oder start oben beim wecker

**Q8:** Was ist explizit out of scope? (z.B. Sound, Push Notifications außerhalb des Browsers, Snooze, OS-weite Alarme)  
**Answer:** (nicht beantwortet)

### Existing Code to Reference
No similar existing features identified for reference.

### Follow-up Questions
(keine)

## Visual Assets

### Files Provided:
No visual assets provided.

## Requirements Summary

### Functional Requirements
- Bei Timer-Ende (Countdown erreicht 0) wird ein „Überfällig“-Zustand erkennbar gemacht (kleiner Badge).
- Beim Erreichen von 0 wird kein natives `alert()` angezeigt, sondern ein einfacher Text im UI.
- Der Timer hält bei 0 an (kein automatisches Weiterlaufen/Auto-Advance).
- Erst nach Nutzeraktion „Fortsetzen“ wird in die nächste Phase gewechselt und weitergemacht.
- Zusätzlich: Wenn der Tab nicht sichtbar ist (`document.visibilityState !== 'visible'`), soll eine Desktop-Notification (Text) gezeigt werden.
- Notification-Permission wird beim Start angefragt (Start auf Task oder Start im Wecker).
- Benachrichtigung erfolgt einmal pro Phasenende (jedes Mal, wenn der Timer 0 erreicht).

### Reusability Opportunities
- (nicht angegeben)

### Scope Boundaries
**In Scope:**
- Visuelle Markierung „Überfällig“ (Badge)
- Einfacher Text im UI bei 0, Timer stoppt; Phase erst nach „Fortsetzen“ weiter
- Desktop-Notification bei nicht sichtbarem Tab (Text), inkl. Permission-Anfrage beim Start

**Out of Scope:**
- (nicht beantwortet)

### Technical Considerations
- Minimiert/Hintergrund wird über `document.visibilityState !== 'visible'` beurteilt.
- Desktop-Notifications via Notification API, Text-only.
