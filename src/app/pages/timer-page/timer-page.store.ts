import { inject, Injectable, signal } from '@angular/core';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeStore } from '../../features/time/time.store';

export type TimerPhase = 'work' | 'break';

@Injectable({ providedIn: 'root' })
export class TimerPageStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly settingsAdapter = inject(SettingsAdapter);
    private readonly tasksStore = inject(TasksStore);
    private readonly timeStore = inject(TimeStore);

    // ===========================================================================================
    // ==== Private state
    // ===========================================================================================

    private readonly _phase = signal<TimerPhase>('work');

    // ===========================================================================================
    // ==== Public state (proxy)
    // ===========================================================================================

    readonly phase = this._phase.asReadonly();
    readonly status = this.timeStore.status;

    constructor() {
        this.applyDurationForPhase(this._phase());

        this.timeStore.onFinished(() => this.advancePhaseAndStart());
    }

    // ===========================================================================================
    // ==== Derived (proxy)
    // ===========================================================================================

    remainingSeconds(): number {
        return this.timeStore.remainingSeconds();
    }

    isRunning(): boolean {
        return this.timeStore.isRunning();
    }

    isPaused(): boolean {
        return this.timeStore.isPaused();
    }

    phaseLabel(): string {
        return this._phase() === 'work' ? 'Arbeitsphase' : 'Pause';
    }

    // ===========================================================================================
    // ==== Actions
    // ===========================================================================================

    start(): void {
        if (this.timeStore.status() === 'paused') {
            this.timeStore.resume();
            return;
        }

        this.applyDurationForPhase(this._phase());
        this.timeStore.start();
    }

    pause(): void {
        this.timeStore.pause();
    }

    resume(): void {
        this.timeStore.resume();
    }

    stop(): void {
        const activeTaskId = this.tasksStore.activeTaskId();
        if (activeTaskId !== null) {
            this.tasksStore.setSolved(activeTaskId, true);
        }

        this.tasksStore.clearActiveTask();
        // "Wie gewohnt": Stop setzt auf die Work-Dauer zurück.
        this._phase.set('work');
        this.applyDurationForPhase('work');
        this.timeStore.stop();
    }

    // ===========================================================================================
    // ==== Phase logic
    // ===========================================================================================

    /**
     * Advances to the next phase and starts the timer.
     */
    private advancePhaseAndStart(): void {
        if (this.timeStore.status() !== 'finished') {
            return;
        }

        const next = this._phase() === 'work' ? 'break' : 'work';
        this._phase.set(next);
        this.applyDurationForPhase(next);
        this.timeStore.start();
    }

    /**
     * Applies the configured duration for the given phase.
     */
    private applyDurationForPhase(phase: TimerPhase): void {
        const settings = this.settingsAdapter.load();
        const minutes = phase === 'work' ? settings.workMinutes : settings.breakMinutes;
        const seconds = Math.max(0, Math.floor(minutes * 60));
        this.timeStore.setInitialDurationSeconds(seconds);
    }
}
