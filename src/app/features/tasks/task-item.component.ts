import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ButtonComponent } from '../../shared/button/button.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { Task } from './task.model';

@Component({
    selector: 'app-task-item',
    imports: [ButtonComponent, CheckboxComponent, DatePipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'flex items-start justify-between gap-3 rounded-md border border-slate-200 p-3',
    },
    templateUrl: './task-item.component.html',
})
export class TaskItemComponent {
    // ===========================================================================================
    // ==== Inputs
    // ===========================================================================================

    task = input.required<Task>();

    // ===========================================================================================
    // ==== Outputs
    // ===========================================================================================

    toggleSolved = output<string>();
    deleteTask = output<string>();

    // ===========================================================================================
    // ==== Events
    // ===========================================================================================

    protected onToggleSolved(): void {
        this.toggleSolved.emit(this.task().id);
    }

    protected onDeleteTask(): void {
        this.deleteTask.emit(this.task().id);
    }
}
