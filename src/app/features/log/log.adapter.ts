import { Injectable } from '@angular/core';
import { LogEntry } from '../../model/log-entry.model';

/**
 * In-memory adapter for log entries.
 *
 * Note: This intentionally does NOT persist to LocalStorage.
 */
@Injectable({ providedIn: 'root' })
export class LogAdapter {
    private entries: LogEntry[] = [];

    loadAll(): LogEntry[] {
        return [...this.entries];
    }

    append(entry: LogEntry): void {
        // newest first
        this.entries = [entry, ...this.entries];
    }

    clear(): void {
        this.entries = [];
    }
}
