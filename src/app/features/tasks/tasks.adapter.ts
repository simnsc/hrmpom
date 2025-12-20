import { Injectable } from '@angular/core';
import { StorageUtil } from '../../util/storage-util';
import { SerializableTask, Task } from '../../model/task.model';

const STORAGE_KEYS = {
    tasks: 'tasks_all',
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
}
