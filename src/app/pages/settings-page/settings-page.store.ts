import { inject, Injectable, signal } from '@angular/core';
import { SettingsAdapter } from '../../features/settings/settings.adapter';

/**
 * Signal-based store for managing settings state.
 */
@Injectable({ providedIn: 'root' })
export class SettingsPageStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly adapter = inject(SettingsAdapter);

    // ===========================================================================================
    // ==== Private properties
    // ===========================================================================================

    private readonly _workMinutes = signal(0);
    private readonly _breakMinutes = signal(0);
    private readonly _isLocked = signal(false);

    // ===========================================================================================
    // ==== Public properties
    // ===========================================================================================

    /** Current work duration in minutes. */
    readonly workMinutes = this._workMinutes.asReadonly();

    /** Current break duration in minutes. */
    readonly breakMinutes = this._breakMinutes.asReadonly();

    /** Whether settings are locked (e.g., timer is running). */
    readonly isLocked = this._isLocked.asReadonly();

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
        this._isLocked.set(settings.isLocked);
    }

    // ===========================================================================================
    // ==== Setter
    // ===========================================================================================

    /** Updates work minutes in the store. Ignored when locked. */
    setWorkMinutes(value: number): void {
        if (this._isLocked()) {
            return;
        }
        this._workMinutes.set(value);
    }

    /** Updates break minutes in the store. Ignored when locked. */
    setBreakMinutes(value: number): void {
        if (this._isLocked()) {
            return;
        }
        this._breakMinutes.set(value);
    }

    /** Sets the locked state. */
    setLocked(value: boolean): void {
        this._isLocked.set(value);
    }

    // ===========================================================================================
    // ==== Persist settings
    // ===========================================================================================

    /** Persists current work minutes to storage. Called on blur. */
    persistWorkMinutes(): void {
        this.adapter.saveWorkMinutes(this._workMinutes());
    }

    /** Persists current break minutes to storage. Called on blur. */
    persistBreakMinutes(): void {
        this.adapter.saveBreakMinutes(this._breakMinutes());
    }
}
