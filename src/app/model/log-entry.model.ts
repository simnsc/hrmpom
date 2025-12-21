export type LogEntryType =
    | 'task.create'
    | 'task.title.update'
    | 'task.start'
    | 'task.solve.toggle'
    | 'task.delete'
    | 'tasks.reset'
    | 'tasks.sample.add'
    | 'tasks.reorder.inactive'
    | 'timer.start'
    | 'timer.pause'
    | 'timer.resume'
    | 'timer.stop'
    | 'timer.finish'
    | 'timer.reset'
    | 'settings.workMinutes'
    | 'settings.breakMinutes'
    | 'settings.longBreakMinutes';

export type LogEntryData = Record<string, unknown>;

export interface LogEntry {
    id: string;
    atMs: number;
    type: LogEntryType;
    data?: LogEntryData;
}
