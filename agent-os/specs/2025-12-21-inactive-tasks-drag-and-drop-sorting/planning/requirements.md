# Spec Requirements: Inactive Tasks Drag & Drop Sorting

## Initial Description
baue eine drag and drop funktion der inaktive tasks ein sodass man sie sortieren kann

## Requirements Discussion

### First Round Questions

**Q1:** Zielbereich der Sortierung: Ich nehme an, dass sich die Drag-and-drop-Sortierung ausschließlich auf die Liste der inaktiven Tasks bezieht, ohne die Reihenfolge der aktiven Tasks zu verändern. Ist das korrekt, oder sollen aktive und inaktive Tasks gemeinsam sortierbar sein?  
**Answer:** 1. nur inaktive

**Q2:** Persistenz der Reihenfolge: Ich gehe davon aus, dass die vom User per Drag-and-drop festgelegte Reihenfolge der inaktiven Tasks persistiert werden soll (z.B. in localStorage wie bei anderen Einstellungen/Tasks), sodass sie beim nächsten Laden erhalten bleibt. Ist das gewünscht, oder reicht eine nur temporäre Sortierung pro Session?  
**Answer:** 2. ja localstorage und nutze dabei dass existeirende storageutil

**Q3:** Sortierlogik und Standardreihenfolge: Ich vermute, dass es weiterhin eine Standardsortierung geben soll (z.B. nach Erstellungsdatum oder Name) und dass die benutzerdefinierte Reihenfolge diese nur für inaktive Tasks überschreibt. Soll die benutzerdefinierte Reihenfolge komplett dominieren, oder möchtest du die Möglichkeit, wieder auf eine automatische Sortierung (z.B. „nach Datum“) zurückzusetzen?  
**Answer:** 3. nichts am stadnard uandern

**Q4:** Interaktion & UX: Für die Drag-and-drop-Interaktion würde ich davon ausgehen, dass es einen klar erkennbaren Griffbereich (z.B. Icon mit „Drag-Handle“) im Task-Item der inaktiven Liste gibt, um versehentliche Drags zu vermeiden. Ist das in deinem Sinne, oder sollen komplette Listeneinträge als Drag-Bereich funktionieren?  
**Answer:** 4. ja

**Q5:** Einschränkungen der Sortierung: Sollen bestimmte inaktive Tasks fixiert sein und nicht verschoben werden dürfen (z.B. System-/Default-Tasks), oder dürfen alle inaktiven Tasks frei sortiert werden?  
**Answer:** 5. nein

**Q6:** Scope-Abgrenzung: Ich nehme an, dass dieses Feature nur die Reihenfolge der inaktiven Tasks betrifft und keine neuen Filter, Gruppen oder zusätzlichen Status (z.B. „archiviert“) einführt. Ist das korrekt, oder sollen im Zuge des Features noch weitere Anpassungen an der Darstellung/Filterung inaktiver Tasks vorgenommen werden?  
**Answer:** 6. ja

### Existing Code to Reference
[Based on user's response about similar features]

**Similar Features Identified:**
- Feature: StorageUtil (LocalStorage Persistenz) - Path: `src/app/util/storage-util.ts`
- Components to potentially reuse: (keine genannt)
- Backend logic to reference: (keine; reine Frontend-App)

### Follow-up Questions
Keine Follow-up-Fragen gestellt.

## Visual Assets

### Files Provided:
[Based on actual bash check, not user statement]

No visual assets provided.

## Requirements Summary

### Functional Requirements
- Inaktive Tasks müssen per Drag & Drop sortierbar sein (nur innerhalb der inaktiven Liste).
- Die vom User festgelegte Reihenfolge der inaktiven Tasks muss im LocalStorage persistiert werden.
- Für Drag & Drop soll ein expliziter Griff/Handle im Task-Item verwendet werden.

### Reusability Opportunities
- Vorhandenes Storage-Utility wiederverwenden: `src/app/util/storage-util.ts` (StorageUtil).

### Scope Boundaries
**In Scope:**
- Drag & Drop Sortierung ausschließlich für inaktive Tasks
- Persistenz der Sortierreihenfolge (LocalStorage) über das bestehende StorageUtil

**Out of Scope:**
- Änderungen an der Standardsortierung
- Fixierte/nicht verschiebbare inaktive Tasks
- Neue Filter/Gruppierungen/Zustände (z.B. „archiviert“)

### Technical Considerations
- Persistenz: LocalStorage über bestehendes `StorageUtil`
- App ist Frontend-only (kein Backend)

