import { computed, inject, Injectable, signal } from '@angular/core';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { LogStore } from '../../features/log/log.store';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeStore } from '../../features/time/time.store';
import { TimerNotificationsService } from './timer-notifications.service';

export type TimerPhase = 'work' | 'break' | 'longBreak';

@Injectable({ providedIn: 'root' })
export class TimerPageStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly settingsAdapter = inject(SettingsAdapter);
    private readonly tasksStore = inject(TasksStore);
    private readonly timeStore = inject(TimeStore);
    private readonly logStore = inject(LogStore);
    private readonly timerNotificationsService = inject(TimerNotificationsService);

    // ===========================================================================================
    // ==== Private state
    // ===========================================================================================

    private readonly _phase = signal<TimerPhase>('work');

    /** Total number of finished work phases since last long break (or stop). */
    private readonly _finishedWorkBlocksSinceLongBreak = signal(0);

    /** Timer reached 0 and is waiting for user to continue to next phase. */
    private readonly _isOverdue = signal(false);

    // ===========================================================================================
    // ==== Public state (proxy)
    // ===========================================================================================

    readonly phase = this._phase.asReadonly();
    readonly status = this.timeStore.status;
    readonly isOverdue = this._isOverdue.asReadonly();

    /** Completed work blocks in the current cycle (0..workBlocksPerCycle). */
    readonly workBlocksCompletedInCycle = computed(() =>
        this.getWorkBlocksCompletedInCycle(this._finishedWorkBlocksSinceLongBreak()),
    );

    /** Current work block index in the cycle (1..workBlocksPerCycle). */
    readonly workBlockInCycle = computed(() => this.getWorkBlockInCycle());

    /** Pomodoro work blocks per cycle before long break. */
    readonly workBlocksPerCycle = 4;

    // ===========================================================================================
    // ==== Constructor
    // ===========================================================================================

    constructor() {
        this.applyDurationForPhase(this._phase());

        this.timeStore.onFinished(() => this.onPhaseFinished());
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
        this.timerNotificationsService.requestPermissionBestEffort();

        const status = this.timeStore.status();
        if (status === 'running') {
            return;
        }

        if (this._isOverdue()) {
            // Explicit user action ("Fortsetzen") is required to advance to the next phase.
            return;
        }

        if (status === 'paused') {
            this.timeStore.resume();
            this.logStore.log('timer.resume', { phase: this._phase() });
            return;
        }

        this.applyDurationForPhase(this._phase());
        this.timeStore.start();
        this.logStore.log('timer.start', { phase: this._phase() });
    }

    pause(): void {
        if (this.timeStore.status() !== 'running') {
            return;
        }
        this.timeStore.pause();
        this.logStore.log('timer.pause', { phase: this._phase() });
    }

    resume(): void {
        if (this.timeStore.status() !== 'paused') {
            return;
        }
        this.timeStore.resume();
        this.logStore.log('timer.resume', { phase: this._phase() });
    }

    reset(): void {
        this._isOverdue.set(false);
        this.tasksStore.clearActiveTask();
        this._phase.set('work');
        this._finishedWorkBlocksSinceLongBreak.set(0);
        this.applyDurationForPhase('work');
        this.timeStore.stop();
    }

    stop(): void {
        const phaseBeforeStop = this._phase();
        const activeTaskId = this.tasksStore.activeTaskId();
        this._isOverdue.set(false);
        this._phase.set('work');
        this._finishedWorkBlocksSinceLongBreak.set(0);
        this.applyDurationForPhase('work');
        this.timeStore.stop();
        this.tasksStore.clearActiveTask();

        this.logStore.log('timer.stop', {
            activeTaskId,
            phaseBeforeStop,
        });
    }

    finish(): void {
        const phaseBeforeFinish = this._phase();
        const activeTaskId = this.tasksStore.activeTaskId();
        if (activeTaskId !== null) {
            this.tasksStore.setSolved(activeTaskId, true);
        }

        this._isOverdue.set(false);
        this.tasksStore.clearActiveTask();
        this._phase.set('work');
        this._finishedWorkBlocksSinceLongBreak.set(0);
        this.applyDurationForPhase('work');
        this.timeStore.stop();

        this.logStore.log('timer.finish', {
            activeTaskId,
            phaseBeforeFinish,
        });
    }

    // ===========================================================================================
    // ==== Phase logic
    // ===========================================================================================

    /**
     * Called exactly when `TimeStore` reaches 0.
     */
    private onPhaseFinished(): void {
        if (this.timeStore.status() !== 'finished') {
            return;
        }

        this._isOverdue.set(true);
        this.timerNotificationsService.notifyPhaseEndedIfHidden({
            phase: this._phase(),
            activeTaskTitle: this.tasksStore.getActiveTask()?.title,
        });
    }

    /**
     * Explicit user action to advance to the next phase and start it.
     */
    continueToNextPhase(): void {
        if (!this._isOverdue() || this.timeStore.status() !== 'finished') {
            return;
        }

        const current = this._phase();
        const next = this.getNextPhase(current);
        this._phase.set(next);
        this.applyDurationForPhase(next);
        this._isOverdue.set(false);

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

    private getWorkBlocksCompletedInCycle(totalFinishedWorkBlocksSinceLongBreak: number): number {
        const mod = totalFinishedWorkBlocksSinceLongBreak % this.workBlocksPerCycle;
        if (mod === 0 && totalFinishedWorkBlocksSinceLongBreak > 0) {
            return this.workBlocksPerCycle;
        }
        return mod;
    }

    private getWorkBlockInCycle(): number {
        if (this._phase() === 'longBreak') {
            return this.workBlocksPerCycle;
        }

        if (this._phase() === 'break') {
            return Math.max(1, this.workBlocksCompletedInCycle());
        }

        // work
        return Math.min(this.workBlocksCompletedInCycle() + 1, this.workBlocksPerCycle);
    }
}
