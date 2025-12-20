import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';
import { TimeStore } from '../time/time.store';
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
    private readonly timeStore = inject(TimeStore);

    // ===========================================================================================
    // ==== Creation
    // ===========================================================================================

    protected createFromPrompt(): void {
        const title = prompt('Neue Aufgabe:');
        this.store.createTask(title);
    }

    protected resetAll(): void {
        const shouldReset = confirm('Alle Aufgaben löschen und den Timer zurücksetzen?');
        if (!shouldReset) {
            return;
        }

        this.store.resetAll();
        this.timeStore.reset();
    }

    // ===========================================================================================
    // ==== Template Accessors
    // ===========================================================================================

    protected readonly summaryText = computed(() => {
        const total = this.store.tasks().length;
        const solved = this.store.tasks().filter((task) => task.isSolved).length;
        return `${solved} / ${total} erledigt`;
    });
}
