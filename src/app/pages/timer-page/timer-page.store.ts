import { computed, inject, Injectable, signal } from '@angular/core';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeStore } from '../../features/time/time.store';

export type TimerPhase = 'work' | 'break' | 'longBreak';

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

    /** Total number of finished work phases since last long break (or stop). */
    private readonly _finishedWorkBlocksSinceLongBreak = signal(0);

    /** Pomodoro work blocks per cycle before long break. */
    readonly workBlocksPerCycle = 4;

    // ===========================================================================================
    // ==== Public state (proxy)
    // ===========================================================================================

    readonly phase = this._phase.asReadonly();
    readonly status = this.timeStore.status;

    /** Completed work blocks in the current cycle (0..workBlocksPerCycle). */
    readonly workBlocksCompletedInCycle = computed(() => {
        const total = this._finishedWorkBlocksSinceLongBreak();
        const mod = total % this.workBlocksPerCycle;
        if (mod === 0 && total > 0) {
            return this.workBlocksPerCycle;
        }
        return mod;
    });

    /** Current work block index in the cycle (1..workBlocksPerCycle). */
    readonly workBlockInCycle = computed(() => {
        const completed = this.workBlocksCompletedInCycle();
        const phase = this._phase();

        if (phase === 'longBreak') {
            return this.workBlocksPerCycle;
        }

        if (phase === 'break') {
            return Math.max(1, completed);
        }

        // work
        return Math.min(completed + 1, this.workBlocksPerCycle);
    });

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
        this._finishedWorkBlocksSinceLongBreak.set(0);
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

        const current = this._phase();
        const next = this.getNextPhase(current);
        this._phase.set(next);
        this.applyDurationForPhase(next);
        this.timeStore.start();
    }

    private getNextPhase(current: TimerPhase): TimerPhase {
        if (current === 'work') {
            this._finishedWorkBlocksSinceLongBreak.update((value) => value + 1);
            const shouldLongBreak =
                this._finishedWorkBlocksSinceLongBreak() % this.workBlocksPerCycle === 0;
            return shouldLongBreak ? 'longBreak' : 'break';
        }

        if (current === 'break') {
            return 'work';
        }

        // longBreak -> work (new cycle)
        this._finishedWorkBlocksSinceLongBreak.set(0);
        return 'work';
    }

    /**
     * Applies the configured duration for the given phase.
     */
    private applyDurationForPhase(phase: TimerPhase): void {
        const settings = this.settingsAdapter.load();
        const minutes =
            phase === 'work'
                ? settings.workMinutes
                : phase === 'break'
                  ? settings.breakMinutes
                  : settings.longBreakMinutes;
        const seconds = Math.max(0, Math.floor(minutes * 60));
        this.timeStore.setInitialDurationSeconds(seconds);
    }
}
