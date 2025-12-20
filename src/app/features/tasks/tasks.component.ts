import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';
import { TaskItemComponent } from './task-item.component';
import { TasksStore } from './tasks.store';

@Component({
    selector: 'app-task-list',
    imports: [ButtonComponent, TaskItemComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './tasks.component.html',
})
export class TasksComponent {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    protected readonly store = inject(TasksStore);

    // ===========================================================================================
    // ==== Template Accessors
    // ===========================================================================================

    protected readonly summaryText = computed(() => {
        const total = this.store.tasks().length;
        const solved = this.store.tasks().filter((task) => task.isSolved).length;
        return `${solved} / ${total} erledigt`;
    });
}
