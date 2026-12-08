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
        path: 'pricing-and-booking',
        loadComponent: () => import('./pages/pricing-and-booking/pricing-and-booking').then((m) => m.PricingAndBooking)
    },
    {
        path: 'about',
        loadComponent: () => import('./pages/about/about').then((m) => m.About)
    },
    {
        path: 'blog',
        loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog)
    },
    {
        path: 'blog/:slug',
        loadComponent: () => import('./pages/blog-post/blog-post').then(m => m.BlogPost),
    }
];
