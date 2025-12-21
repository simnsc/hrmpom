import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CheckboxComponent } from '../../shared/components/checkbox/checkbox.component';
import { Task } from '../../model/task.model';
import { TasksStore } from '../tasks/tasks.store';
import { TimerPageStore } from '../../pages/timer-page/timer-page.store';

@Component({
    selector: 'app-task-item',
    imports: [ButtonComponent, CheckboxComponent, DatePipe, CdkDrag, CdkDragHandle],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './task-item.component.html',
})
export class TaskItemComponent {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    private tasksStore = inject(TasksStore);
    private timerPageStore = inject(TimerPageStore);

    // ===========================================================================================
    // ==== Inputs
    // ===========================================================================================

    task = input.required<Task>();
    isActive = input(false);

    // ===========================================================================================
    // ==== Events
    // ===========================================================================================

    protected onToggleSolved(): void {
        this.tasksStore.toggleSolved(this.task().id);
    }

    protected onDeleteTask(): void {
        this.tasksStore.delete(this.task().id);
    }

    protected onEditTask(): void {
        const taskId = this.task().id;
        const current = this.tasksStore.getTask(taskId);

        if (current === null) {
            return;
        }

        const nextTitle = prompt('Titel bearbeiten:', current.title);
        this.tasksStore.updateTaskTitle(taskId, nextTitle);
    }

    protected onStartTask(): void {
        this.timerPageStore.reset();
        this.tasksStore.startTask(this.task().id);
        this.timerPageStore.start();
    }

    protected onFinishTask(): void {
        this.timerPageStore.finish();
    }
}
