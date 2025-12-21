import { TestBed } from '@angular/core/testing';
import { TasksAdapter } from './tasks.adapter';
import { Task } from '../../model/task.model';
import { TasksStore } from './tasks.store';

describe('TasksStore', () => {
    let adapter: TasksAdapter;
    let store: TasksStore;
    let originalDateNow: typeof Date.now;

    beforeEach(() => {
        localStorage.clear();

        originalDateNow = Date.now;

        TestBed.configureTestingModule({
            providers: [TasksAdapter, TasksStore],
        });

        adapter = TestBed.inject(TasksAdapter);
    });

    afterEach(() => {
        localStorage.clear();

        Date.now = originalDateNow;
    });

    it('should create a task (trimmed title)', () => {
        store = TestBed.inject(TasksStore);
        Date.now = (() => 123) as unknown as typeof Date.now;

        store.createTask('  Meine Aufgabe  ');

        const tasks = store.tasks();
        expect(tasks.length).toBe(1);
        expect(tasks[0].title).toBe('Meine Aufgabe');
        expect(tasks[0].createdAtMs).toBe(123);
        expect(tasks[0].isSolved).toBe(false);

        const stored = adapter.loadAll();
        expect(stored.length).toBe(1);
        expect(stored[0].title).toBe('Meine Aufgabe');
    });

    it('should not create a task when title is null', () => {
        store = TestBed.inject(TasksStore);
        store.createTask(null);
        expect(store.tasks().length).toBe(0);
    });

    it('should not create a task when title is empty/whitespace', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('   ');
        expect(store.tasks().length).toBe(0);
    });

    it('should update a task title (trimmed) and persist it', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        const taskId = store.tasks()[0].id;
        store.updateTaskTitle(taskId, '  B  ');

        expect(store.tasks()[0].title).toBe('B');
        expect(adapter.loadAll()[0].title).toBe('B');
    });

    it('should not update a task title when next title is null/empty/unchanged', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        const taskId = store.tasks()[0].id;

        store.updateTaskTitle(taskId, null);
        expect(store.tasks()[0].title).toBe('A');

        store.updateTaskTitle(taskId, '   ');
        expect(store.tasks()[0].title).toBe('A');

        store.updateTaskTitle(taskId, 'A');
        expect(store.tasks()[0].title).toBe('A');
    });

    it('should toggle solved state', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        const taskId = store.tasks()[0].id;
        store.toggleSolved(taskId);
        expect(store.tasks()[0].isSolved).toBe(true);
        expect(adapter.loadAll()[0].isSolved).toBe(true);

        store.toggleSolved(taskId);
        expect(store.tasks()[0].isSolved).toBe(false);
        expect(adapter.loadAll()[0].isSolved).toBe(false);
    });

    it('should delete a task', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        store.delete(store.tasks()[0].id);
        expect(store.tasks().length).toBe(0);
        expect(adapter.loadAll().length).toBe(0);
    });

    it('should mark exactly one task as active', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');
        store.createTask('B');

        const [b, a] = store.tasks();

        store.startTask(a.id);
        expect(store.activeTaskId()).toBe(a.id);

        store.startTask(b.id);
        expect(store.activeTaskId()).toBe(b.id);
    });

    it('should reset solved state to false when starting a task', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        const taskId = store.tasks()[0].id;
        store.toggleSolved(taskId);
        expect(store.tasks()[0].isSolved).toBe(true);

        store.startTask(taskId);
        expect(store.tasks()[0].isSolved).toBe(false);
        expect(adapter.loadAll()[0].isSolved).toBe(false);
    });

    it('should not set active task when id does not exist', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        store.startTask('does-not-exist');
        expect(store.activeTaskId()).toBe(null);
    });

    it('should prevent deleting the active task', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        const taskId = store.tasks()[0].id;
        store.startTask(taskId);
        store.delete(taskId);

        expect(store.tasks().length).toBe(1);
        expect(adapter.loadAll().length).toBe(1);
    });

    it('should load tasks from storage on initialization', () => {
        adapter.saveAll([new Task('1', 'X', 10, false)]);

        store = TestBed.inject(TasksStore);
        expect(store.tasks().length).toBe(1);
        expect(store.tasks()[0].title).toBe('X');
    });

    it('should persist active task id when starting and restore it on initialization', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');
        store.createTask('B');

        const activeId = store.tasks()[1].id;
        store.startTask(activeId);
        expect(store.activeTaskId()).toBe(activeId);

        // New store instance should restore active task id from storage.
        store = TestBed.inject(TasksStore);
        expect(store.activeTaskId()).toBe(activeId);
    });

    it('should clear persisted active task id when clearing active task', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');

        const id = store.tasks()[0].id;
        store.startTask(id);
        expect(store.activeTaskId()).toBe(id);

        store.clearActiveTask();
        expect(store.activeTaskId()).toBe(null);

        // New store instance should not restore an active task id.
        store = TestBed.inject(TasksStore);
        expect(store.activeTaskId()).toBe(null);
    });

    it('should reset all tasks (store + storage)', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');
        store.createTask('B');
        expect(store.tasks().length).toBe(2);
        expect(adapter.loadAll().length).toBe(2);

        store.resetAll();
        expect(store.tasks().length).toBe(0);
        expect(adapter.loadAll().length).toBe(0);
    });

    it('should reorder inactive tasks and persist the new order (no active task)', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');
        store.createTask('B');
        store.createTask('C');

        // createTask prepends: [C, B, A]
        expect(store.tasks().map((t) => t.title)).toEqual(['C', 'B', 'A']);

        store.reorderInactive(0, 2);

        expect(store.tasks().map((t) => t.title)).toEqual(['B', 'A', 'C']);
        expect(adapter.loadAll().map((t) => t.title)).toEqual(['B', 'A', 'C']);
    });

    it('should reorder inactive tasks and ignore the active task position', () => {
        store = TestBed.inject(TasksStore);
        store.createTask('A');
        store.createTask('B');
        store.createTask('C');

        // [C, B, A]
        const tasks = store.tasks();
        const activeTask = tasks[1]; // "B" at index 1
        store.startTask(activeTask.id);

        expect(store.activeTaskId()).toBe(activeTask.id);

        // Visible (inactive) list is [C, A] relative to store order.
        store.reorderInactive(0, 1);

        // Active task position is not preserved; we keep active task and reorder only inactive tasks.
        expect(store.tasks().map((t) => t.title)).toEqual(['B', 'A', 'C']);
        expect(store.activeTaskId()).toBe(activeTask.id);
        expect(adapter.loadAll().map((t) => t.title)).toEqual(['B', 'A', 'C']);
    });
});
