import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { CheckboxComponent } from '../../shared/components/checkbox/checkbox.component';
import { Task } from '../../model/task.model';

@Component({
    selector: 'app-task-item',
    imports: [ButtonComponent, CheckboxComponent, DatePipe, CdkDrag, CdkDragHandle],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './task-item.component.html',
})
export class TaskItemComponent {
    // ===========================================================================================
    // ==== Inputs
    // ===========================================================================================

    task = input.required<Task>();
    isActive = input(false);

    // ===========================================================================================
    // ==== Outputs
    // ===========================================================================================

    toggleSolved = output<string>();
    editTask = output<string>();
    deleteTask = output<string>();
    startTask = output<string>();
    finishTask = output<void>();

    // ===========================================================================================
    // ==== Events
    // ===========================================================================================

    protected onToggleSolved(): void {
        this.toggleSolved.emit(this.task().id);
    }

    protected onDeleteTask(): void {
        this.deleteTask.emit(this.task().id);
    }

    protected onEditTask(): void {
        this.editTask.emit(this.task().id);
    }

    protected onStartTask(): void {
        this.startTask.emit(this.task().id);
    }

    protected onFinishTask(): void {
        this.finishTask.emit();
    }
}
