import { Injectable } from '@angular/core';
import { StorageUtil } from '../../util/storage-util';
import { SerializableTask, Task } from '../../model/task.model';

const STORAGE_KEYS = {
    tasks: 'tasks_all',
    activeTaskId: 'tasks_active_task_id',
} as const;

@Injectable({ providedIn: 'root' })
export class TasksAdapter {
    private readonly storage = StorageUtil.local;

    // ===========================================================================================
    // ==== Load
    // ===========================================================================================

    loadAll(): Task[] {
        const stored = this.storage.getArray<SerializableTask>(STORAGE_KEYS.tasks);
        if (stored === null) {
            return [];
        }

        return stored
            .filter(Boolean)
            .map((dto) => new Task(dto.id, dto.title, dto.createdAtMs, dto.isSolved));
    }

    loadActiveTaskId(): string | null {
        return this.storage.getString(STORAGE_KEYS.activeTaskId);
    }

    // ===========================================================================================
    // ==== Store
    // ===========================================================================================

    saveAll(tasks: Task[]): void {
        const serializableTasks: SerializableTask[] = tasks.map((task) => ({
            id: task.id,
            title: task.title,
            createdAtMs: task.createdAtMs,
            isSolved: task.isSolved,
        }));

        this.storage.setItem(STORAGE_KEYS.tasks, serializableTasks);
    }

    saveActiveTaskId(taskId: string | null): void {
        if (taskId === null) {
            this.storage.removeItem(STORAGE_KEYS.activeTaskId);
            return;
        }

        this.storage.setItem(STORAGE_KEYS.activeTaskId, taskId);
    }
}
