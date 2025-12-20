import { uuid } from '../../util/uuid';

/**
 * Represents a task that can be serialized for storage or transmission.
 */
export interface SerializableTask {
    id: string;
    title: string;
    createdAtMs: number;
    isSolved: boolean;
}

/**
 * Represents a task that can be added to the task list.
 */
export class Task implements SerializableTask {
    constructor(
        readonly id: string,
        readonly title: string,
        readonly createdAtMs: number,
        readonly isSolved: boolean,
    ) {}

    static create(title: string): Task {
        return new Task(uuid(), title, Date.now(), false);
    }
}
