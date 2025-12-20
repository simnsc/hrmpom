import { TestBed } from '@angular/core/testing';
import { SettingsAdapter } from '../../features/settings/settings.adapter';
import { TasksAdapter } from '../../features/tasks/tasks.adapter';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeStore } from '../../features/time/time.store';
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

    beforeEach(() => {
        localStorage.clear();

        originalSetTimeout = window.setTimeout;
        originalClearTimeout = window.clearTimeout;
        originalDateNow = Date.now;

        window.setTimeout = (() => 0 as unknown as number) as unknown as typeof window.setTimeout;
        window.clearTimeout = (() => undefined) as unknown as typeof window.clearTimeout;
        Date.now = (() => nowMs) as unknown as typeof Date.now;

        nowMs = 0;

        TestBed.configureTestingModule({
            providers: [SettingsAdapter, TasksAdapter, TasksStore, TimeStore, TimerPageStore],
        });

        adapter = TestBed.inject(SettingsAdapter);
        adapter.saveWorkMinutes(1);
        adapter.saveBreakMinutes(5);

        timeStore = TestBed.inject(TimeStore);
        tasksStore = TestBed.inject(TasksStore);
        store = TestBed.inject(TimerPageStore);
    });

    afterEach(() => {
        localStorage.clear();

        window.setTimeout = originalSetTimeout;
        window.clearTimeout = originalClearTimeout;
        Date.now = originalDateNow;
    });

    function setNowMs(value: number): void {
        nowMs = value;
    }

    it('should auto-switch to break and start when work finishes', () => {
        setNowMs(0);
        store.start();
        expect(store.phase()).toBe('work');
        expect(store.status()).toBe('running');

        setNowMs(60_000);
        timeStore.refresh();

        expect(store.phase()).toBe('break');
        expect(store.status()).toBe('running');
        expect(store.remainingSeconds()).toBe(5 * 60);
    });

    it('stop should reset to work phase', () => {
        setNowMs(0);
        store.start();

        setNowMs(60_000);
        timeStore.refresh(); // switch to break
        expect(store.phase()).toBe('break');

        store.stop();
        expect(store.phase()).toBe('work');
        expect(store.remainingSeconds()).toBe(1 * 60);
    });

    it('stop should clear the active task', () => {
        tasksStore.createTask('A');
        const taskId = tasksStore.tasks()[0].id;
        tasksStore.startTask(taskId);
        expect(tasksStore.activeTaskId()).toBe(taskId);

        store.stop();

        expect(tasksStore.activeTaskId()).toBe(null);
    });
});
