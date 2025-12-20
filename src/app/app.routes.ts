import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'settings',
    },
    {
        path: 'settings',
        loadComponent: () =>
            import('./pages/settings-page/settings-page.component').then(
                (m) => m.SettingsPageComponent,
            ),
    },
    {
        path: 'timer',
        loadComponent: () =>
            import('./pages/timer-page/timer-page.component').then((m) => m.TimerPageComponent),
    },
    {
        path: 'log',
        loadComponent: () =>
            import('./pages/log-page/log-page.component').then((m) => m.LogPageComponent),
    },
    {
        path: '**',
        redirectTo: 'settings',
    },
];
