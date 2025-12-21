import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { LogStore } from '../../features/log/log.store';
import { LogMessagePipe } from '../../shared/pipes/log-message.pipe';

@Component({
    selector: 'app-log',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [DatePipe, ButtonComponent, LogMessagePipe],
    template: `
        <section class="space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h1 class="text-xl font-semibold">Log</h1>

                <app-button
                    variant="secondary"
                    (click)="store.clear()"
                    [disabled]="store.entries().length === 0"
                    ariaLabel="Log leeren"
                >
                    Leeren
                </app-button>
            </div>

            @if (store.entries().length === 0) {
                <p class="text-sm text-slate-600">Noch keine Einträge.</p>
            } @else {
                <ol class="space-y-2" role="list">
                    @for (entry of store.entries(); track entry.id) {
                        <li class="rounded-md border border-slate-200 bg-white p-3">
                            <div class="flex flex-wrap items-baseline justify-between gap-2">
                                <p class="text-sm font-medium text-slate-900">
                                    {{ entry | logMessage }}
                                </p>
                                <p class="text-xs text-slate-500">
                                    {{ entry.atMs | date: 'yyyy-MM-dd HH:mm:ss' }}
                                </p>
                            </div>
                            <p class="mt-1 text-xs font-mono text-slate-600">{{ entry.type }}</p>
                        </li>
                    }
                </ol>
            }
        </section>
    `,
})
export class LogPageComponent {
    protected readonly store = inject(LogStore);
}
