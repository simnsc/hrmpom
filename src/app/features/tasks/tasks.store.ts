import { Injectable, inject, signal } from '@angular/core';
import { Task } from '../../model/task.model';
import { TasksAdapter } from './tasks.adapter';

@Injectable({ providedIn: 'root' })
export class TasksStore {
    private readonly tasksAdapter = inject(TasksAdapter);

    private readonly _tasks = signal<Task[]>([]);
    readonly tasks = this._tasks.asReadonly();

    private readonly _activeTaskId = signal<string | null>(null);
    readonly activeTaskId = this._activeTaskId.asReadonly();

    constructor() {
        this._tasks.set(this.tasksAdapter.loadAll());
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
    }

    // ===========================================================================================
    // ==== Reset
    // ===========================================================================================

    resetAll(): void {
        this._tasks.set([]);
        this.tasksAdapter.saveAll([]);

        this._activeTaskId.set(null);
    }

    // ===========================================================================================
    // ==== Active Task
    // ===========================================================================================

    startTask(taskId: string): void {
        const exists = this._tasks().some((task) => task.id === taskId);
        if (!exists) {
            return;
        }

        // Starting a task re-opens it.
        this.setSolved(taskId, false);
        this._activeTaskId.set(taskId);
    }

    clearActiveTask(): void {
        this._activeTaskId.set(null);
    }

    // ===========================================================================================
    // ==== Toggle Solved
    // ===========================================================================================

    toggleSolved(taskId: string): void {
        const nextTasks = this._tasks().map((task) => {
            if (task.id !== taskId) {
                return task;
            }

            return new Task(task.id, task.title, task.createdAtMs, !task.isSolved);
        });

        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);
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

    delete(taskId: string): void {
        if (this._activeTaskId() === taskId) {
            return;
        }

        const nextTasks = this._tasks().filter((task) => task.id !== taskId);
        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);
    }
}
