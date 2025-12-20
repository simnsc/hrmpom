import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-header',
    imports: [RouterLink, RouterLinkActive, NgOptimizedImage],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <header class="border-b bg-white">
            <div class="mx-auto max-w-4xl px-4 py-4">
                <h1 class="text-lg font-semibold">
                    <a class="inline-flex items-center gap-2" routerLink="/timer">
                        <img
                            ngSrc="/pom-logo.png"
                            alt="Pomodoro"
                            class="h-20 w-20"
                            decoding="async"
                            height="456"
                            width="504"
                        />
                        <span>Pomodoro</span>
                    </a>
                </h1>

                <nav class="mt-3" aria-label="Primary">
                    <ul class="flex gap-2" role="list">
                        <li>
                            <a
                                class="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
                                routerLink="/settings"
                                routerLinkActive="bg-slate-900 text-white"
                                [routerLinkActiveOptions]="{ exact: true }"
                                >Einstellungen</a
                            >
                        </li>
                        <li>
                            <a
                                class="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
                                routerLink="/timer"
                                routerLinkActive="bg-slate-900 text-white"
                                [routerLinkActiveOptions]="{ exact: true }"
                                >Wecker</a
                            >
                        </li>
                        <li>
                            <a
                                class="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
                                routerLink="/log"
                                routerLinkActive="bg-slate-900 text-white"
                                [routerLinkActiveOptions]="{ exact: true }"
                                >Log</a
                            >
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    `,
})
export class HeaderComponent {}
