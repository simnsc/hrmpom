import { Injectable, inject, signal } from '@angular/core';
import { LogAdapter } from './log.adapter';
import { LogEntry, LogEntryData, LogEntryType } from '../../model/log-entry.model';
import { uuid } from '../../util/uuid';

@Injectable({ providedIn: 'root' })
export class LogStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly adapter = inject(LogAdapter);

    // ===========================================================================================
    // ==== State
    // ===========================================================================================

    private readonly _entries = signal<LogEntry[]>([]);
    readonly entries = this._entries.asReadonly();

    // ===========================================================================================
    // ==== Constructor
    // ===========================================================================================

    constructor() {
        this._entries.set(this.adapter.loadAll());
    }

    // ===========================================================================================
    // ==== Actions
    // ===========================================================================================

    log(type: LogEntryType, data?: LogEntryData): void {
        const entry: LogEntry = {
            id: uuid(),
            atMs: Date.now(),
            type,
            data,
        };

        this.adapter.append(entry);
        this._entries.set(this.adapter.loadAll());
    }

    clear(): void {
        this.adapter.clear();
        this._entries.set([]);
    }
}
