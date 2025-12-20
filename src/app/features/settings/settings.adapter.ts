import { Injectable } from '@angular/core';
import { StorageUtil } from '../../util/storage-util';
import { DEFAULT_SETTINGS, type Settings } from './settings.model';

/** Storage keys for settings values. */
const STORAGE_KEYS = {
    workMinutes: 'settings_work_minutes',
    breakMinutes: 'settings_break_minutes',
} as const;

/**
 * Adapter for persisting and loading settings from LocalStorage via StorageUtil.
 */
@Injectable({ providedIn: 'root' })
export class SettingsAdapter {
    private readonly storage = StorageUtil.local;

    // ===========================================================================================
    // ==== Load
    // ===========================================================================================

    /** Loads all settings from storage, applying defaults where values are missing. */
    load(): Settings {
        const workMinutes = this.storage.getNumber(STORAGE_KEYS.workMinutes);
        const breakMinutes = this.storage.getNumber(STORAGE_KEYS.breakMinutes);

        return {
            workMinutes: workMinutes ?? DEFAULT_SETTINGS.workMinutes,
            breakMinutes: breakMinutes ?? DEFAULT_SETTINGS.breakMinutes,
            isLocked: DEFAULT_SETTINGS.isLocked,
        };
    }

    // ===========================================================================================
    // ==== Store
    // ===========================================================================================

    /** Saves the work minutes to storage. */
    saveWorkMinutes(value: number): void {
        this.storage.setItem(STORAGE_KEYS.workMinutes, value);
    }

    /** Saves the break minutes to storage. */
    saveBreakMinutes(value: number): void {
        this.storage.setItem(STORAGE_KEYS.breakMinutes, value);
    }
}
