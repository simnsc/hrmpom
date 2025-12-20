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
            import('./features/settings/settings.component').then((m) => m.SettingsComponent),
    },
    {
        path: 'timer',
        loadComponent: () =>
            import('./features/timer/timer.component').then((m) => m.TimerComponent),
    },
    {
        path: 'log',
        loadComponent: () => import('./features/log/log.component').then((m) => m.LogComponent),
    },
    {
        path: '**',
        redirectTo: 'settings',
    },
];
