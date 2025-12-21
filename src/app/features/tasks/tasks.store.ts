import { Injectable, inject, signal } from '@angular/core';
import { Task } from '../../model/task.model';
import { LogStore } from '../log/log.store';
import { TasksAdapter } from './tasks.adapter';

@Injectable({ providedIn: 'root' })
export class TasksStore {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private readonly tasksAdapter = inject(TasksAdapter);
    private readonly logStore = inject(LogStore);

    // ===========================================================================================
    // ==== Private state
    // ===========================================================================================

    private readonly _tasks = signal<Task[]>([]);
    private readonly _activeTaskId = signal<string | null>(null);

    // ===========================================================================================
    // ==== Public state
    // ===========================================================================================

    readonly tasks = this._tasks.asReadonly();
    readonly activeTaskId = this._activeTaskId.asReadonly();

    // ===========================================================================================
    // ==== Constructor
    // ===========================================================================================

    constructor() {
        this._tasks.set(this.tasksAdapter.loadAll());
        this._activeTaskId.set(this.tasksAdapter.loadActiveTaskId());
    }

    // ===========================================================================================
    // ==== Getters
    // ===========================================================================================

    /**
     * Gets the currently active task (if any).
     * Returns null if no task is active.
     */
    getActiveTask(): Task | null {
        const activeTaskId = this.activeTaskId();
        return activeTaskId === null ? null : (this.getTask(activeTaskId) ?? null);
    }

    /**
     * Gets the task with the given id (if any).
     * Returns null if no task with the given id exists.
     */
    getTask(taskId: string): Task | null {
        return taskId === null ? null : (this.tasks().find((t) => t.id === taskId) ?? null);
    }

    // ===========================================================================================
    // ==== Edit
    // ===========================================================================================

    /**
     * Updates the task title.
     */
    updateTaskTitle(taskId: string, title: string | null): void {
        const current = this.getTask(taskId);
        const nextTitle = title?.trim() ?? null;

        if (
            current === null ||
            nextTitle === null ||
            nextTitle.length === 0 ||
            nextTitle === current.title
        ) {
            return;
        }

        const nextTasks = this._tasks().map((task) => {
            if (task.id !== taskId) {
                return task;
            }

            return new Task(task.id, nextTitle, task.createdAtMs, task.isSolved);
        });

        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);

        this.logStore.log('task.title.update', {
            taskId: current.id,
            previous: current.title,
            next: nextTitle,
        });
    }

    // ===========================================================================================
    // ==== Reorder (Inactive Tasks)
    // ===========================================================================================

    /**
     * Reorders the inactive task list (i.e. all tasks excluding the active task).
     * Indices are relative to the inactive list as rendered in the UI.
     *
     * The active task (if any) is kept in its current position in the underlying tasks array.
     */
    reorderInactive(previousIndex: number, currentIndex: number): void {
        const tasks = this._tasks();
        const activeTaskId = this._activeTaskId();

        if (previousIndex === currentIndex || tasks.length < 2) {
            return;
        }

        // Indices come from the inactive list rendered in the UI.
        const activeTask = activeTaskId ? (tasks.find((t) => t.id === activeTaskId) ?? null) : null;
        const inactiveTasks = activeTask ? tasks.filter((t) => t.id !== activeTaskId) : tasks;

        const reorderedInactive = this.moveItem(inactiveTasks, previousIndex, currentIndex);
        if (reorderedInactive === inactiveTasks) {
            return;
        }

        // Active task is ignored for ordering; we keep it (if present) but do not preserve its index.
        const nextTasks = activeTask ? [activeTask, ...reorderedInactive] : reorderedInactive;

        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);

        this.logStore.log('tasks.reorder.inactive', {
            from: previousIndex + 1,
            to: currentIndex + 1,
            previousIndex,
            currentIndex,
        });
    }

    private moveItem<T>(arr: T[], from: number, to: number): T[] {
        const next = [...arr];
        const [item] = next.splice(from, 1);
        next.splice(to, 0, item);
        return next;
    }

    // ===========================================================================================
    // ==== Creation
    // ===========================================================================================

    createTask(title: string | null): void {
        if (title === null) {
            return;
        }

        const trimmedTitle = title.trim();
        if (trimmedTitle.length === 0) {
            return;
        }

        const task = Task.create(trimmedTitle);
        const nextTasks = [task, ...this._tasks()];
        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);

        this.logStore.log('task.create', {
            taskId: task.id,
            title: task.title,
        });
    }

    addSampleTasks(): void {
        const sampleTitles: string[] = [
            'Pomodoro-Setup prüfen (Timer + Pause)',
            'E-Mails beantworten (10 Minuten)',
            'Ticket #123: Bug analysieren',
            'Ticket #123: Fix umsetzen',
            'Code Review: PR von Max',
            'Kurze Notizen zum heutigen Stand',
            'Meeting vorbereiten (Agenda)',
            'Dokumentation aktualisieren',
            'Refactoring: kleine Aufräumarbeiten',
            'Feierabend-Check: Offene Punkte notieren',
        ];

        const sampleTasks = sampleTitles.map((title) => Task.create(title));
        const nextTasks = [...sampleTasks, ...this._tasks()];
        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);

        this.logStore.log('tasks.sample.add', { count: sampleTasks.length });
    }

    // ===========================================================================================
    // ==== Reset
    // ===========================================================================================

    resetAll(): void {
        this._tasks.set([]);
        this.tasksAdapter.saveAll([]);

        this._activeTaskId.set(null);
        this.tasksAdapter.saveActiveTaskId(null);

        this.logStore.log('tasks.reset');
    }

    // ===========================================================================================
    // ==== Active Task
    // ===========================================================================================

    startTask(taskId: string): void {
        const task = this.getTask(taskId);
        if (task === null) {
            return;
        }

        // Starting a task re-opens it.
        this.setSolved(taskId, false);
        this._activeTaskId.set(taskId);
        this.tasksAdapter.saveActiveTaskId(taskId);

        this.logStore.log('task.start', {
            taskId: task.id,
            title: task.title,
        });
    }

    clearActiveTask(): void {
        this._activeTaskId.set(null);
        this.tasksAdapter.saveActiveTaskId(null);
    }

    // ===========================================================================================
    // ==== Toggle Solved
    // ===========================================================================================

    toggleSolved(taskId: string): void {
        const current = this.getTask(taskId);
        if (current === null) {
            return;
        }

        const nextSolved = !current.isSolved;
        const nextTasks = this._tasks().map((task) => {
            if (task.id !== taskId) {
                return task;
            }

            return new Task(task.id, task.title, task.createdAtMs, nextSolved);
        });

        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);

        this.logStore.log('task.solve.toggle', {
            taskId: current.id,
            title: current.title,
            isSolved: nextSolved,
            state: nextSolved ? 'erledigt' : 'wieder geöffnet',
        });
    }

    /**
     * Sets the solved state explicitly (useful to avoid accidental toggling).
     */
    setSolved(taskId: string, isSolved: boolean): void {
        const nextTasks = this._tasks().map((task) => {
            if (task.id !== taskId) {
                return task;
            }

            if (task.isSolved === isSolved) {
                return task;
            }

            return new Task(task.id, task.title, task.createdAtMs, isSolved);
        });

        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);
    }

    // ===========================================================================================
    // ==== Delete
    // ===========================================================================================

    /**
     * Deletes the task with the given id.
     * Does nothing if the task is not found.
     * Does nothing if the task is the currently active task.
     */
    delete(taskId: string): void {
        if (this._activeTaskId() === taskId) {
            return;
        }

        const current = this.getTask(taskId);
        const nextTasks = this._tasks().filter((task) => task.id !== taskId);
        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);

        if (current !== null) {
            this.logStore.log('task.delete', {
                taskId: current.id,
                title: current.title,
            });
        }
    }
}
