import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-header',
    imports: [RouterLink, RouterLinkActive, NgOptimizedImage],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <header class="border-b bg-white">
            <div
                class="mx-auto flex max-w-4xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
                <h1 class="text-lg font-semibold">
                    <a class="inline-flex items-center gap-2" routerLink="/timer">
                        <img
                            ngSrc="/pom-logo.png"
                            alt="Pomodoro"
                            class="h-14 w-auto"
                            decoding="async"
                            height="456"
                            width="504"
                        />
                        <h1 class="text-2xl">Pomodoro</h1>
                    </a>
                </h1>

                <nav aria-label="Primary" class="sm:ml-auto">
                    <ul class="flex flex-wrap justify-start gap-2 sm:justify-end" role="list">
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
