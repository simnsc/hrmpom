import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, HeaderComponent],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div class="min-h-dvh bg-slate-50 text-slate-900">
            <app-header />

            <main class="mx-auto max-w-4xl px-4 py-6">
                <router-outlet />
            </main>
        </div>
    `,
    styleUrl: './app.scss',
})
export class App {}
