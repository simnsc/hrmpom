import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { SecondsToMmSsPipe } from '../../shared/pipes/seconds-to-mm-ss.pipe';
import { TimerPhaseLabelPipe } from '../../shared/pipes/timer-phase-label.pipe';
import { TimerPageStore } from '../../pages/timer-page/timer-page.store';

@Component({
    selector: 'app-time',
    imports: [ButtonComponent, SecondsToMmSsPipe, TimerPhaseLabelPipe],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div class="rounded-lg border border-slate-200 bg-white p-4">
            <p class="text-sm font-medium text-slate-600">
                {{ store.phase() | timerPhaseLabel }}
            </p>
            <p class="mt-0.5 text-xs text-slate-500">
                Zyklus: {{ store.workBlockInCycle() }} / {{ store.workBlocksPerCycle }}
            </p>
            <p class="mt-1 mb-5 font-mono text-4xl font-semibold" aria-live="polite">
                {{ store.remainingSeconds() | secondsToMmSs }}
            </p>

            <div class="flex flex-wrap gap-2">
                @if (store.isRunning()) {
                    <app-button variant="secondary" (click)="store.pause()" ariaLabel="Pausieren">
                        Pausieren
                    </app-button>
                } @else if (store.isPaused()) {
                    <app-button (click)="store.resume()" ariaLabel="Fortsetzen"
                        >Fortsetzen</app-button
                    >
                } @else {
                    <app-button (click)="store.start()">Start</app-button>
                }

                <app-button
                    variant="secondary"
                    (click)="store.stop()"
                    [disabled]="store.status() === 'idle'"
                >
                    Stop
                </app-button>
            </div>
        </div>
    `,
})
export class TimeComponent {
    protected readonly store = inject(TimerPageStore);
}
