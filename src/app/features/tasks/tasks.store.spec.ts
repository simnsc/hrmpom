import { TestBed } from '@angular/core/testing';
import { TasksAdapter } from './tasks.adapter';
import { Task } from './task.model';
import { TasksStore } from './tasks.store';

describe('TasksStore', () => {
    let adapter: TasksAdapter;
    let store: TasksStore;
    let originalPrompt: typeof window.prompt;
    let originalDateNow: typeof Date.now;

    beforeEach(() => {
        localStorage.clear();

        originalPrompt = window.prompt;
        originalDateNow = Date.now;

        TestBed.configureTestingModule({
            providers: [TasksAdapter, TasksStore],
        });

        adapter = TestBed.inject(TasksAdapter);
    });

    afterEach(() => {
        localStorage.clear();

        window.prompt = originalPrompt;
        Date.now = originalDateNow;
    });

    it('should create a task from prompt (trimmed title)', () => {
        store = TestBed.inject(TasksStore);
        window.prompt = (() => '  Meine Aufgabe  ') as unknown as typeof window.prompt;
        Date.now = (() => 123) as unknown as typeof Date.now;

        store.createFromPrompt();

        const tasks = store.tasks();
        expect(tasks.length).toBe(1);
        expect(tasks[0].title).toBe('Meine Aufgabe');
        expect(tasks[0].createdAtMs).toBe(123);
        expect(tasks[0].isSolved).toBe(false);

        const stored = adapter.loadAll();
        expect(stored.length).toBe(1);
        expect(stored[0].title).toBe('Meine Aufgabe');
    });

    it('should not create a task when prompt is cancelled', () => {
        store = TestBed.inject(TasksStore);
        window.prompt = (() => null) as unknown as typeof window.prompt;

        store.createFromPrompt();
        expect(store.tasks().length).toBe(0);
    });

    it('should not create a task when title is empty/whitespace', () => {
        store = TestBed.inject(TasksStore);
        window.prompt = (() => '   ') as unknown as typeof window.prompt;

        store.createFromPrompt();
        expect(store.tasks().length).toBe(0);
    });

    it('should toggle solved state', () => {
        store = TestBed.inject(TasksStore);
        window.prompt = (() => 'A') as unknown as typeof window.prompt;
        store.createFromPrompt();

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
        window.prompt = (() => 'A') as unknown as typeof window.prompt;
        store.createFromPrompt();

        const taskId = store.tasks()[0].id;
        store.delete(taskId);
        expect(store.tasks().length).toBe(0);
        expect(adapter.loadAll().length).toBe(0);
    });

    it('should load tasks from storage on initialization', () => {
        adapter.saveAll([new Task('1', 'X', 10, false)]);

        store = TestBed.inject(TasksStore);
        expect(store.tasks().length).toBe(1);
        expect(store.tasks()[0].title).toBe('X');
    });
});
