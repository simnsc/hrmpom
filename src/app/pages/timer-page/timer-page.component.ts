import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TasksComponent } from '../../features/tasks/tasks.component';
import { TimeComponent } from '../../features/time/time.component';

@Component({
    selector: 'app-timer',
    imports: [TimeComponent, TasksComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: `timer-page.component.html`,
})
export class TimerPageComponent {}
