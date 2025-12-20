import { Injectable, inject, signal } from '@angular/core';
import { Task } from './task.model';
import { TasksAdapter } from './tasks.adapter';

@Injectable({ providedIn: 'root' })
export class TasksStore {
    private readonly tasksAdapter = inject(TasksAdapter);

    private readonly _tasks = signal<Task[]>([]);
    readonly tasks = this._tasks.asReadonly();

    constructor() {
        this._tasks.set(this.tasksAdapter.loadAll());
    }

    // ===========================================================================================
    // ==== Creation
    // ===========================================================================================

    createFromPrompt(): void {
        const title = window.prompt('Neue Aufgabe:');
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

    // ===========================================================================================
    // ==== Delete
    // ===========================================================================================

    delete(taskId: string): void {
        const nextTasks = this._tasks().filter((task) => task.id !== taskId);
        this._tasks.set(nextTasks);
        this.tasksAdapter.saveAll(nextTasks);
    }
}
