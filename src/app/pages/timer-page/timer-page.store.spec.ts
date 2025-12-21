import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { TasksAdapter } from '../../features/tasks/tasks.adapter';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeStore } from '../../features/time/time.store';
import { TimerPhaseLabelPipe } from '../../shared/pipes/timer-phase-label.pipe';
import { TimerPageStore } from './timer-page.store';

describe('TimerPageStore', () => {
    let store: TimerPageStore;
    let tasksStore: TasksStore;
    let timeStore: TimeStore;
    let adapter: SettingsAdapter;

    let nowMs = 0;
    let originalSetTimeout: typeof window.setTimeout;
    let originalClearTimeout: typeof window.clearTimeout;
    let originalDateNow: typeof Date.now;
    let originalNotification: unknown;
    let originalVisibilityState: PropertyDescriptor | undefined;

    beforeEach(() => {
        localStorage.clear();

        originalSetTimeout = window.setTimeout;
        originalClearTimeout = window.clearTimeout;
        originalDateNow = Date.now;

        window.setTimeout = (() => 0 as unknown as number) as unknown as typeof window.setTimeout;
        window.clearTimeout = (() => undefined) as unknown as typeof window.clearTimeout;
        Date.now = (() => nowMs) as unknown as typeof Date.now;

        nowMs = 0;

        originalNotification = (globalThis as unknown as { Notification?: unknown }).Notification;
        originalVisibilityState = Object.getOwnPropertyDescriptor(document, 'visibilityState');

        TestBed.configureTestingModule({
            providers: [
                SettingsAdapter,
                TasksAdapter,
                TasksStore,
                TimeStore,
                TimerPhaseLabelPipe,
                TimerPageStore,
            ],
        });

        adapter = TestBed.inject(SettingsAdapter);
        adapter.saveWorkMinutes(1);
        adapter.saveBreakMinutes(1);
        adapter.saveLongBreakMinutes(7);

        timeStore = TestBed.inject(TimeStore);
        tasksStore = TestBed.inject(TasksStore);
        store = TestBed.inject(TimerPageStore);
    });

    afterEach(() => {
        localStorage.clear();

        window.setTimeout = originalSetTimeout;
        window.clearTimeout = originalClearTimeout;
        Date.now = originalDateNow;

        if (originalVisibilityState) {
            Object.defineProperty(document, 'visibilityState', originalVisibilityState);
        }

        (globalThis as unknown as { Notification?: unknown }).Notification =
            originalNotification as undefined | unknown;
    });

    function setNowMs(value: number): void {
        nowMs = value;
    }

    it('should stop at 0 and wait for explicit continue (work -> break)', () => {
        setNowMs(0);
        store.start();
        expect(store.phase()).toBe('work');
        expect(store.status()).toBe('running');
        expect(store.isOverdue()).toBe(false);
        expect(store.workBlocksCompletedInCycle()).toBe(0);
        expect(store.workBlockInCycle()).toBe(1);

        setNowMs(60_000);
        timeStore.refresh();

        expect(store.phase()).toBe('work');
        expect(store.status()).toBe('finished');
        expect(store.isOverdue()).toBe(true);
        expect(store.remainingSeconds()).toBe(0);
        expect(store.workBlocksCompletedInCycle()).toBe(0);
        expect(store.workBlockInCycle()).toBe(1);

        store.continueToNextPhase();
        expect(store.phase()).toBe('break');
        expect(store.status()).toBe('running');
        expect(store.isOverdue()).toBe(false);
        expect(store.remainingSeconds()).toBe(60);
    });

    it('should switch to long break after 4 finished work blocks', () => {
        // work(1) -> break(1) -> work(1) -> break(1) -> work(1) -> break(1) -> work(1) -> longBreak(7)
        setNowMs(0);
        store.start();
        expect(store.phase()).toBe('work');
        expect(store.workBlocksCompletedInCycle()).toBe(0);
        expect(store.workBlockInCycle()).toBe(1);

        // 1st work finished -> break
        setNowMs(60_000);
        timeStore.refresh();
        expect(store.phase()).toBe('work');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('break');
        expect(store.workBlocksCompletedInCycle()).toBe(1);
        expect(store.workBlockInCycle()).toBe(1);

        // 1st break finished -> work
        setNowMs(120_000);
        timeStore.refresh();
        expect(store.phase()).toBe('break');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('work');
        expect(store.workBlocksCompletedInCycle()).toBe(1);
        expect(store.workBlockInCycle()).toBe(2);

        // 2nd work finished -> break
        setNowMs(180_000);
        timeStore.refresh();
        expect(store.phase()).toBe('work');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('break');
        expect(store.workBlocksCompletedInCycle()).toBe(2);
        expect(store.workBlockInCycle()).toBe(2);

        // 2nd break finished -> work
        setNowMs(240_000);
        timeStore.refresh();
        expect(store.phase()).toBe('break');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('work');
        expect(store.workBlocksCompletedInCycle()).toBe(2);
        expect(store.workBlockInCycle()).toBe(3);

        // 3rd work finished -> break
        setNowMs(300_000);
        timeStore.refresh();
        expect(store.phase()).toBe('work');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('break');
        expect(store.workBlocksCompletedInCycle()).toBe(3);
        expect(store.workBlockInCycle()).toBe(3);

        // 3rd break finished -> work
        setNowMs(360_000);
        timeStore.refresh();
        expect(store.phase()).toBe('break');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('work');
        expect(store.workBlocksCompletedInCycle()).toBe(3);
        expect(store.workBlockInCycle()).toBe(4);

        // 4th work finished -> longBreak
        setNowMs(420_000);
        timeStore.refresh();
        expect(store.phase()).toBe('work');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('longBreak');
        expect(store.remainingSeconds()).toBe(7 * 60);
        expect(store.workBlocksCompletedInCycle()).toBe(4);
        expect(store.workBlockInCycle()).toBe(4);

        // long break finished -> work (new cycle)
        setNowMs(840_000);
        timeStore.refresh();
        expect(store.phase()).toBe('longBreak');
        expect(store.isOverdue()).toBe(true);
        store.continueToNextPhase();
        expect(store.phase()).toBe('work');
        expect(store.workBlocksCompletedInCycle()).toBe(0);
        expect(store.workBlockInCycle()).toBe(1);
    });

    it('stop should reset to work phase', () => {
        setNowMs(0);
        store.start();

        setNowMs(60_000);
        timeStore.refresh(); // finished work
        expect(store.phase()).toBe('work');
        expect(store.isOverdue()).toBe(true);

        store.stop();
        expect(store.phase()).toBe('work');
        expect(store.remainingSeconds()).toBe(60);
        expect(store.isOverdue()).toBe(false);
        expect(store.workBlocksCompletedInCycle()).toBe(0);
        expect(store.workBlockInCycle()).toBe(1);
    });

    it('stop should clear the active task', () => {
        tasksStore.createTask('A');
        const taskId = tasksStore.tasks()[0].id;
        tasksStore.startTask(taskId);
        expect(tasksStore.activeTaskId()).toBe(taskId);

        store.stop();

        expect(tasksStore.activeTaskId()).toBe(taskId);
    });

    it('finish should mark the active task as solved and clear it', () => {
        tasksStore.createTask('A');
        const taskId = tasksStore.tasks()[0].id;
        tasksStore.startTask(taskId);
        expect(tasksStore.activeTaskId()).toBe(taskId);
        expect(tasksStore.getTask(taskId)?.isSolved).toBe(false);

        store.finish();

        expect(tasksStore.getTask(taskId)?.isSolved).toBe(true);
        expect(tasksStore.activeTaskId()).toBe(null);
    });

    it('should request Notification permission on start (best-effort)', () => {
        const requestPermission = vi.fn(() => Promise.resolve('granted' as NotificationPermission));
        const NotificationMock = vi.fn() as unknown as {
            permission: NotificationPermission;
            requestPermission: () => Promise<NotificationPermission>;
        };
        NotificationMock.permission = 'default';
        NotificationMock.requestPermission = requestPermission;

        (globalThis as unknown as { Notification?: unknown }).Notification =
            NotificationMock as unknown;

        store.start();
        expect(requestPermission).toHaveBeenCalledTimes(1);
    });

    it('should show a desktop notification once when a phase ends and tab is hidden', () => {
        Object.defineProperty(document, 'visibilityState', {
            value: 'hidden',
            configurable: true,
        });

        const NotificationMock = vi.fn() as unknown as {
            permission: NotificationPermission;
            requestPermission: () => Promise<NotificationPermission>;
        };
        NotificationMock.permission = 'granted';
        NotificationMock.requestPermission = vi.fn(() =>
            Promise.resolve('granted' as NotificationPermission),
        );

        (globalThis as unknown as { Notification?: unknown }).Notification =
            NotificationMock as unknown;

        setNowMs(0);
        store.start();
        setNowMs(60_000);
        timeStore.refresh(); // phase end

        expect(NotificationMock).toHaveBeenCalledTimes(1);
    });
});
