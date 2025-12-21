import { inject, Injectable, signal } from '@angular/core';
import { LogStore } from '../log/log.store';
import { SettingsAdapter } from '../settings/settings.adapter';

export type TimerStatus = 'idle' | 'running' | 'paused' | 'stopped' | 'finished';

@Injectable({ providedIn: 'root' })
export class TimeStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly settingsAdapter = inject(SettingsAdapter);
    private readonly logStore = inject(LogStore);

    // ===========================================================================================
    // ==== Private state
    // ===========================================================================================

    private readonly _status = signal<TimerStatus>('idle');
    private readonly _initialDurationSeconds = signal(0);
    private readonly _remainingMs = signal(0);

    private readonly _endAtMs = signal<number | null>(null);

    private timeoutId: number | null = null;
    private readonly finishedListeners = new Set<() => void>();

    // ===========================================================================================
    // ==== Public state
    // ===========================================================================================

    readonly status = this._status.asReadonly();
    readonly initialDurationSeconds = this._initialDurationSeconds.asReadonly();
    readonly endAtMs = this._endAtMs.asReadonly();

    constructor() {
        this.applyInitialDurationFromSettings();
    }

    // ===========================================================================================
    // ==== Derived
    // ===========================================================================================

    remainingSeconds(): number {
        return Math.max(0, Math.ceil(this._remainingMs() / 1000));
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

    /**
     * Registers a callback that fires exactly when the timer finishes (reaches 0).
     * Returns an unsubscribe function.
     */
    onFinished(listener: () => void): () => void {
        this.finishedListeners.add(listener);
        return () => this.finishedListeners.delete(listener);
    }

    /**
     * Updates the configured duration for the next start/stop reset.
     *
     * Note: This does NOT affect a currently running timer.
     * - When idle/stopped/finished, the displayed remaining time is updated to match.
     * - When paused, the remaining time is kept so "resume" stays correct.
     */
    setInitialDurationSeconds(seconds: number): void {
        const safeSeconds = Math.max(0, Math.floor(seconds));
        this._initialDurationSeconds.set(safeSeconds);

        const status = this._status();
        if (status === 'idle' || status === 'stopped' || status === 'finished') {
            this._remainingMs.set(safeSeconds * 1000);
        }
    }

    start(): void {
        if (this._status() === 'running') {
            return;
        }

        const initialMs = this._initialDurationSeconds() * 1000;
        this._remainingMs.set(initialMs);
        this._status.set('running');

        this._endAtMs.set(Date.now() + initialMs);
        this.scheduleNextTick();
    }

    pause(): void {
        if (this._status() !== 'running') {
            return;
        }

        this.refresh();
        this._status.set('paused');
        this._endAtMs.set(null);
        this.clearScheduledTick();
    }

    resume(): void {
        if (this._status() !== 'paused') {
            return;
        }
        this._status.set('running');

        const remainingMs = this._remainingMs();
        this._endAtMs.set(Date.now() + remainingMs);
        this.scheduleNextTick();
    }

    stop(): void {
        if (this._status() === 'idle') {
            return;
        }

        this.clearScheduledTick();
        this._endAtMs.set(null);
        this._status.set('stopped');
        this._remainingMs.set(this._initialDurationSeconds() * 1000);
    }

    reset(): void {
        this.clearScheduledTick();
        this._endAtMs.set(null);

        this.applyInitialDurationFromSettings();
        this._status.set('idle');

        this.logStore.log('timer.reset');
    }

    /**
     * Recomputes remaining time based on the absolute end timestamp.
     * Public to allow deterministic tests without relying on browser timers.
     */
    refresh(): void {
        const endAtMs = this._endAtMs();
        if (this._status() !== 'running' || endAtMs === null) {
            return;
        }

        const remainingMs = endAtMs - Date.now();
        if (remainingMs <= 0) {
            this._remainingMs.set(0);
            this._status.set('finished');
            this._endAtMs.set(null);
            this.clearScheduledTick();
            for (const listener of Array.from(this.finishedListeners)) {
                try {
                    listener();
                } catch {
                    // ignore listener errors
                }
            }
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
