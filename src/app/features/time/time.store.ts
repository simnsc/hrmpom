import { inject, Injectable, signal } from '@angular/core';
import { SettingsAdapter } from '../settings/settings.adapter';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'stopped' | 'finished';

@Injectable({ providedIn: 'root' })
export class TimeStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly settingsAdapter = inject(SettingsAdapter);

    // ===========================================================================================
    // ==== Private state
    // ===========================================================================================

    private readonly _status = signal<TimerStatus>('idle');
    private readonly _initialDurationSeconds = signal(0);
    private readonly _remainingMs = signal(0);

    private endAtMs: number | null = null;
    private timeoutId: number | null = null;

    // ===========================================================================================
    // ==== Public state
    // ===========================================================================================

    readonly status = this._status.asReadonly();
    readonly initialDurationSeconds = this._initialDurationSeconds.asReadonly();
    readonly remainingMs = this._remainingMs.asReadonly();

    constructor() {
        this.applyInitialDurationFromSettings();
    }

    // ===========================================================================================
    // ==== Derived
    // ===========================================================================================

    remainingSeconds(): number {
        return Math.max(0, Math.ceil(this._remainingMs() / 1000));
    }

    remainingMmSs(): string {
        return formatSecondsToMmSs(this.remainingSeconds());
    }

    isRunning(): boolean {
        return this._status() === 'running';
    }

    isPaused(): boolean {
        return this._status() === 'paused';
    }

    // ===========================================================================================
    // ==== Actions
    // ===========================================================================================

    start(): void {
        if (this._status() === 'running') {
            return;
        }

        const initialMs = this._initialDurationSeconds() * 1000;
        this._remainingMs.set(initialMs);
        this._status.set('running');

        this.endAtMs = Date.now() + initialMs;
        this.scheduleNextTick();
    }

    pause(): void {
        if (this._status() !== 'running') {
            return;
        }

        this.refresh();
        this._status.set('paused');
        this.endAtMs = null;
        this.clearScheduledTick();
    }

    resume(): void {
        if (this._status() !== 'paused') {
            return;
        }
        this._status.set('running');

        const remainingMs = this._remainingMs();
        this.endAtMs = Date.now() + remainingMs;
        this.scheduleNextTick();
    }

    stop(): void {
        if (this._status() === 'idle') {
            return;
        }

        this.clearScheduledTick();
        this.endAtMs = null;
        this._status.set('stopped');
        this._remainingMs.set(this._initialDurationSeconds() * 1000);
    }

    reset(): void {
        this.clearScheduledTick();
        this.endAtMs = null;

        this.applyInitialDurationFromSettings();
        this._status.set('idle');
    }

    /**
     * Recomputes remaining time based on the absolute end timestamp.
     * Public to allow deterministic tests without relying on browser timers.
     */
    refresh(): void {
        if (this._status() !== 'running' || this.endAtMs === null) {
            return;
        }

        const remainingMs = this.endAtMs - Date.now();
        if (remainingMs <= 0) {
            this._remainingMs.set(0);
            this._status.set('finished');
            this.endAtMs = null;
            this.clearScheduledTick();
            return;
        }

        this._remainingMs.set(remainingMs);
    }

    // ===========================================================================================
    // ==== Scheduling
    // ===========================================================================================

    private scheduleNextTick(): void {
        this.clearScheduledTick();
        this.refresh();

        if (this._status() !== 'running') {
            return;
        }

        const remainingMs = this._remainingMs();
        const nextChangeInMs = Math.max(10, remainingMs % 1000 || 1000);

        this.timeoutId = setTimeout(() => this.scheduleNextTick(), nextChangeInMs);
    }

    private clearScheduledTick(): void {
        if (this.timeoutId === null) {
            return;
        }
        clearTimeout(this.timeoutId);
        this.timeoutId = null;
    }

    private applyInitialDurationFromSettings(): void {
        const settings = this.settingsAdapter.load();
        const initialSeconds = Math.max(0, Math.floor(settings.workMinutes * 60));

        this._initialDurationSeconds.set(initialSeconds);
        this._remainingMs.set(initialSeconds * 1000);
    }
}

export function formatSecondsToMmSs(totalSeconds: number): string {
    const safeSeconds = Math.max(0, Math.floor(totalSeconds));
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
