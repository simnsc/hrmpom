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
            <div class="flex items-center justify-between gap-2">
                <p class="text-sm font-medium text-slate-600">
                    {{ store.phase() | timerPhaseLabel }}
                </p>
                @if (store.isOverdue()) {
                    <span
                        class="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900"
                    >
                        Überfällig
                    </span>
                }
            </div>
            <p class="mt-0.5 text-xs text-slate-500">
                Zyklus: {{ store.workBlockInCycle() }} / {{ store.workBlocksPerCycle }}
            </p>
            <p class="mt-1 mb-5 font-mono text-4xl font-semibold" aria-live="polite">
                {{ store.remainingSeconds() | secondsToMmSs }}
            </p>

            @if (store.isOverdue()) {
                <p class="-mt-3 mb-5 text-sm text-slate-700" aria-live="polite">
                    Timer ist abgelaufen. Mit Fortsetzen geht es weiter.
                </p>
            }

            <div class="flex flex-wrap gap-2">
                @if (store.isRunning()) {
                    <app-button variant="secondary" (click)="store.pause()" ariaLabel="Pausieren">
                        Pausieren
                    </app-button>
                } @else if (store.isOverdue()) {
                    <app-button (click)="store.continueToNextPhase()" ariaLabel="Fortsetzen">
                        Fortsetzen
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
