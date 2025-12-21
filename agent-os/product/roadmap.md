# Product Roadmap

1. [x] **App-Grundstruktur mit 3 Tabs** — Angular-App mit Tab-Navigation (Einstellungen, Wecker, Log) und grundlegendem Layout mit Tailwind CSS `S`

2. [x] **Einstellungen-Tab** — Formular zur Konfiguration von Arbeits- und Pausendauer mit Validierung; Einstellungen werden gesperrt sobald Timer aktiv ist `S`

3. [x] **Aufgabenverwaltung** — Aufgaben erstellen, bearbeiten und löschen; Liste der wartenden Aufgaben anzeigen; Bearbeitung/Löschung nur wenn Timer nicht aktiv `M`

4. [x] **Timer-Steuerung** — Wecker starten und stoppen; visueller Countdown; automatischer Wechsel zwischen Arbeits- und Pausenphasen `M`

5. [x] **Aufgaben abschließen** — Aufgaben als erledigt markieren; erledigte Aufgaben visuell unterscheiden `XS`

6. [x] **Überfällige Wecker** — Überfällige Aufgaben visuell markieren; Browser-Hinweis (Badge/Text) bei Überfälligkeit anzeigen `S`

7. [x] **Event-Log Tab** — Alle Ereignisse (Start, Stop, Aufgabe erledigt, etc.) chronologisch im Log-Tab anzeigen `S`

8. [x] **Beispieldaten & Reset** — Button zum Einfügen von Beispieldaten; Button zum vollständigen Zurücksetzen aller Daten `XS`

9. [x] **LocalStorage Persistenz** — Einstellungen und Aufgaben im LocalStorage speichern und beim App-Start wiederherstellen `S`

10. [x] **Desktop Notifications** — Browser Notification API integrieren; Benachrichtigungen bei minimiertem Fenster anzeigen `S`

11. [x] **Aufgaben sortieren** — Aufgaben per Up/Down-Buttons oder Drag & Drop neu anordnen `M`

12. [ ] **Persistenz/State-Storage optimieren** — Statt viele einzelne LocalStorage-Entries zu speichern, den gesamten relevanten App-State als Objekt versioniert persistieren pro Store `S`

13. [ ] **Wecker vollständig persistieren** — Timer/Wecker-Zustand so speichern, dass man den Browser schließen kann und nach erneutem Öffnen an der richtigen Stelle weiterläuft `M`

14. [ ] **Timer-Logik: Web Worker evaluieren** — Prüfen (und ggf. umsetzen), ob die Timer-Logik in einen Worker ausgelagert werden sollte, um Drift/Throttling bei inaktiven Tabs zu reduzieren `S`

> Notes
> - Order items by technical dependencies and product architecture
> - Each item should represent an end-to-end functional and testable feature
> - Effort scale: XS (1 day), S (2-3 days), M (1 week), L (2 weeks), XL (3+ weeks)
