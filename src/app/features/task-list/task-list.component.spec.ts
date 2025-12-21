import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { TimerPageStore } from '../../pages/timer-page/timer-page.store';
import { TimeStore } from '../time/time.store';
import { TasksAdapter } from '../tasks/tasks.adapter';
import { TaskListComponent } from './task-list.component';
import { TasksStore } from '../tasks/tasks.store';

describe('TasksComponent', () => {
    it('should start the timer when a task is started', () => {
        const calls: Array<'resetForTaskStart' | 'start'> = [];
        const timerPageStore = {
            resetForTaskStart: () => {
                calls.push('resetForTaskStart');
            },
            start: () => {
                calls.push('start');
            },
        };

        TestBed.configureTestingModule({
            imports: [TaskListComponent],
            providers: [
                TasksAdapter,
                TasksStore,
                { provide: TimerPageStore, useValue: timerPageStore },
                { provide: TimeStore, useValue: { reset: () => undefined } },
            ],
        });

        const fixture = TestBed.createComponent(TaskListComponent);
        const component = fixture.componentInstance;

        const store = (component as unknown as { store: TasksStore }).store;

        store.createTask('A');
        fixture.detectChanges();
        const taskId = store.tasks()[0].id;

        const startButton = fixture.nativeElement.querySelector(
            'button[aria-label="Aufgabe starten"]',
        ) as HTMLButtonElement | null;
        expect(startButton).not.toBeNull();

        startButton?.click();
        fixture.detectChanges();

        expect(store.activeTaskId()).toBe(taskId);
        expect(calls).toEqual(['resetForTaskStart', 'start']);
    });

    it('should delegate drop event indices to the store reorder method', () => {
        TestBed.configureTestingModule({
            imports: [TaskListComponent],
            providers: [
                TasksAdapter,
                TasksStore,
                {
                    provide: TimerPageStore,
                    useValue: { resetForTaskStart: () => undefined, start: () => undefined },
                },
                { provide: TimeStore, useValue: { reset: () => undefined } },
            ],
        });

        const fixture = TestBed.createComponent(TaskListComponent);
        const component = fixture.componentInstance;

        const store = (component as unknown as { store: TasksStore }).store;
        const reorderSpy = vi.spyOn(store, 'reorderInactive');

        (component as unknown as { onDrop: (e: unknown) => void }).onDrop({
            previousIndex: 0,
            currentIndex: 1,
        });

        expect(reorderSpy).toHaveBeenCalledWith(0, 1);
    });
});
