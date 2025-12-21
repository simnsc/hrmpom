import { Pipe, PipeTransform } from '@angular/core';
import { LOG_MESSAGES } from '../../features/log/log.messages';
import { LogEntry } from '../../model/log-entry.model';

@Pipe({ name: 'logMessage' })
export class LogMessagePipe implements PipeTransform {
    transform(entry: LogEntry): string {
        const type = entry.type;
        const data = entry.data;

        if (!type) {
            return '';
        }

        const template = LOG_MESSAGES[type] ?? type;
        if (!data) {
            return template;
        }

        return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_match, key: string) => {
            const value = data[key];
            if (value === undefined || value === null) {
                return '';
            }
            if (typeof value === 'string') {
                return value;
            }
            return String(value);
        });
    }
}
