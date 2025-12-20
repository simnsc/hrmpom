import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-timer',
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <section class="space-y-2">
            <h1 class="text-xl font-semibold">Wecker</h1>
            <p class="text-sm text-slate-600">Placeholder view – no logic yet.</p>
        </section>
    `,
})
export class TimerPageComponent {}
