import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home)
    },
    {
        path: 'services',
        loadComponent: () => import('./pages/services/services').then((m) => m.Services)
    },
    {
        path: 'about',
        loadComponent: () => import('./pages/about/about').then((m) => m.About)
    }
];
