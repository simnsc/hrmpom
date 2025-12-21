import { computed, inject, Injectable, signal } from '@angular/core';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { LogStore } from '../../features/log/log.store';
import { TimeStore } from '../../features/time/time.store';

/**
 * Signal-based store for managing settings state.
 */
@Injectable({ providedIn: 'root' })
export class SettingsPageStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly adapter = inject(SettingsAdapter);
    private readonly logStore = inject(LogStore);
    private readonly timeStore = inject(TimeStore);

    // ===========================================================================================
    // ==== Private properties
    // ===========================================================================================

    private readonly _workMinutes = signal(0);
    private readonly _breakMinutes = signal(0);
    private readonly _longBreakMinutes = signal(0);

    // ===========================================================================================
    // ==== Public properties
    // ===========================================================================================

    /** Current work duration in minutes. */
    readonly workMinutes = this._workMinutes.asReadonly();

    /** Current break duration in minutes. */
    readonly breakMinutes = this._breakMinutes.asReadonly();

    /** Current long break duration in minutes. */
    readonly longBreakMinutes = this._longBreakMinutes.asReadonly();

    /** Whether settings are locked (e.g., timer is running). */
    readonly isLocked = computed(() => {
        const status = this.timeStore.status();
        return status === 'running' || status === 'paused';
    });

    // ===========================================================================================
    // ==== Constructor
    // ===========================================================================================

    constructor() {
        this.loadSettings();
    }

    // ===========================================================================================
    // ==== Load
    // ===========================================================================================

    /** Loads settings from adapter and initializes the store. */
    private loadSettings(): void {
        const settings = this.adapter.load();
        this._workMinutes.set(settings.workMinutes);
        this._breakMinutes.set(settings.breakMinutes);
        this._longBreakMinutes.set(settings.longBreakMinutes);
    }

    // ===========================================================================================
    // ==== Setter
    // ===========================================================================================

    /** Updates work minutes in the store. Ignored when locked. */
    setWorkMinutes(value: number): void {
        if (this.isLocked()) {
            return;
        }
        this._workMinutes.set(value);
    }

    /** Updates break minutes in the store. Ignored when locked. */
    setBreakMinutes(value: number): void {
        if (this.isLocked()) {
            return;
        }
        this._breakMinutes.set(value);
    }

    /** Updates long break minutes in the store. Ignored when locked. */
    setLongBreakMinutes(value: number): void {
        if (this.isLocked()) {
            return;
        }
        this._longBreakMinutes.set(value);
    }

    // ===========================================================================================
    // ==== Persist settings
    // ===========================================================================================

    /** Persists current work minutes to storage. Called on blur. */
    persistWorkMinutes(): void {
        const previous = this.adapter.load().workMinutes;
        this.adapter.saveWorkMinutes(this._workMinutes());
        const next = this._workMinutes();
        if (next !== previous) {
            this.logStore.log('settings.workMinutes', { previous, next });
        }

        this.syncTimerToWorkDurationIfApplicable();
    }

    /** Persists current break minutes to storage. Called on blur. */
    persistBreakMinutes(): void {
        const previous = this.adapter.load().breakMinutes;
        this.adapter.saveBreakMinutes(this._breakMinutes());
        const next = this._breakMinutes();
        if (next !== previous) {
            this.logStore.log('settings.breakMinutes', { previous, next });
        }
    }

    /** Persists current long break minutes to storage. Called on blur. */
    persistLongBreakMinutes(): void {
        const previous = this.adapter.load().longBreakMinutes;
        this.adapter.saveLongBreakMinutes(this._longBreakMinutes());
        const next = this._longBreakMinutes();
        if (next !== previous) {
            this.logStore.log('settings.longBreakMinutes', { previous, next });
        }
    }

    private syncTimerToWorkDurationIfApplicable(): void {
        const status = this.timeStore.status();
        if (status !== 'idle' && status !== 'stopped') {
            return;
        }

        const seconds = Math.max(0, Math.floor(this._workMinutes() * 60));
        this.timeStore.setInitialDurationSeconds(seconds);
    }
}
