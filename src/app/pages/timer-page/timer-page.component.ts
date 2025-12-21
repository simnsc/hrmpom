import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TasksComponent } from '../../features/tasks/tasks.component';
import { Task } from '../../model/task.model';
import { TaskItemComponent } from '../../features/task-item/task-item.component';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeComponent } from '../../features/time/time.component';
import { TimerPageStore } from './timer-page.store';

@Component({
    selector: 'app-timer',
    imports: [TimeComponent, TaskItemComponent, TasksComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: `timer-page.component.html`,
})
export class TimerPageComponent {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    protected readonly tasksStore = inject(TasksStore);
    private readonly timerPageStore = inject(TimerPageStore);

    // ===========================================================================================
    // ==== Template Accessors
    // ===========================================================================================

    protected readonly activeTask = computed<Task | null>(() => this.tasksStore.getActiveTask());

    // ===========================================================================================
    // ==== Events
    // ===========================================================================================

    protected onToggleSolved(taskId: string): void {
        this.tasksStore.toggleSolved(taskId);
    }

    protected onFinishActiveTask(): void {
        this.timerPageStore.stop();
    }
}
