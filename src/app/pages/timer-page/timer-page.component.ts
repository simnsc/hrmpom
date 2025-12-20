import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TimeComponent } from '../../features/time/time.component';

@Component({
    selector: 'app-timer',
    imports: [TimeComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: `timer-page.component.html`,
})
export class TimerPageComponent {}
