import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TaskListComponent } from '../../features/task-list/task-list.component';
import { Task } from '../../model/task.model';
import { TaskItemComponent } from '../../features/task-item/task-item.component';
import { TasksStore } from '../../features/tasks/tasks.store';
import { TimeComponent } from '../../features/time/time.component';

@Component({
    selector: 'app-timer',
    imports: [TimeComponent, TaskItemComponent, TaskListComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: `timer-page.component.html`,
})
export class TimerPageComponent {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    protected readonly tasksStore = inject(TasksStore);

    // ===========================================================================================
    // ==== Template Accessors
    // ===========================================================================================

    protected readonly activeTask = computed<Task | null>(() => this.tasksStore.getActiveTask());
}
