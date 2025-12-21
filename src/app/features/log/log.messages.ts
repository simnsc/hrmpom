import { LogEntryType } from '../../model/log-entry.model';

/**
 * Centralized log message templates.
 *
 * Use `{{param}}` placeholders that are replaced via `renderLogMessage`.
 */
export const LOG_MESSAGES: Record<LogEntryType, string> = {
    'task.create': 'Aufgabe erstellt: {{title}}',
    'task.title.update': 'Aufgabe umbenannt: {{previous}} → {{next}}',
    'task.start': 'Aufgabe gestartet: {{title}}',
    'task.solve.toggle': 'Aufgabe {{state}}: {{title}}',
    'task.delete': 'Aufgabe gelöscht: {{title}}',
    'tasks.reset': 'Alle Aufgaben zurückgesetzt',
    'tasks.sample.add': 'Beispielaufgaben erstellt: {{count}}',
    'tasks.reorder.inactive': 'Inaktive Aufgaben sortiert: {{from}} → {{to}}',
    'timer.start': 'Timer gestartet',
    'timer.pause': 'Timer pausiert',
    'timer.resume': 'Timer fortgesetzt',
    'timer.stop': 'Timer gestoppt',
    'timer.finish': 'Aufgabe beendet',
    'timer.reset': 'Timer zurückgesetzt',
    'settings.workMinutes': 'Einstellung geändert: Arbeitsdauer = {{next}} min',
    'settings.breakMinutes': 'Einstellung geändert: Pause = {{next}} min',
    'settings.longBreakMinutes': 'Einstellung geändert: Lange Pause = {{next}} min',
};
