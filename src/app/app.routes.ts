import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'lab4',
    loadComponent: () => import('./lab4/lab4.page').then((m) => m.Lab4Page),
  },
  {
    path: 'lab5',
    loadComponent: () => import('./lab5/lab5.page').then((m) => m.Lab5Page),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
