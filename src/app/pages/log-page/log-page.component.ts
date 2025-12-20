import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-log',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <section class="space-y-2">
            <h1 class="text-xl font-semibold">Log</h1>
            <p class="text-sm text-slate-600">Platzhalteransicht – noch keine Logik.</p>
        </section>
    `,
})
export class LogPageComponent {}
