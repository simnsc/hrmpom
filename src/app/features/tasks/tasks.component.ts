import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CdkDragDrop, CdkDropList } from '@angular/cdk/drag-drop';
import { TimerPageStore } from '../../pages/timer-page/timer-page.store';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { TimeStore } from '../time/time.store';
import { TaskItemComponent } from '../task-item/task-item.component';
import { TasksStore } from './tasks.store';

@Component({
    selector: 'app-task-list',
    imports: [ButtonComponent, TaskItemComponent, CdkDropList],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './tasks.component.html',
})
export class TasksComponent {
    // ===========================================================================================
    // ==== DI
    // ===========================================================================================

    protected readonly store = inject(TasksStore);
    private readonly timeStore = inject(TimeStore);
    private readonly timerPageStore = inject(TimerPageStore);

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

    protected onStartTask(taskId: string): void {
        this.store.startTask(taskId);
        this.timerPageStore.start();
    }

    protected onEditTask(taskId: string): void {
        const current = this.store.getTask(taskId);
        if (current === null) {
            return;
        }

        const nextTitle = prompt('Titel bearbeiten:', current.title);
        this.store.updateTaskTitle(taskId, nextTitle);
    }

    // ===========================================================================================
    // ==== Drag & Drop
    // ===========================================================================================

    protected onDrop(event: CdkDragDrop<unknown>): void {
        this.store.reorderInactive(event.previousIndex, event.currentIndex);
    }

    // ===========================================================================================
    // ==== Template Accessors
    // ===========================================================================================

    protected readonly summaryText = computed(() => {
        const total = this.store.tasks().length;
        const solved = this.store.tasks().filter((task) => task.isSolved).length;
        return `${solved} / ${total} erledigt`;
    });

    protected readonly visibleTasks = computed(() => {
        const activeTaskId = this.store.activeTaskId();
        return this.store.tasks().filter((task) => task.id !== activeTaskId);
    });
}
