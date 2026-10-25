import { Routes } from '@angular/router';
import { authGuard } from './admin/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home.component').then((m) => m.HomeComponent), title: 'Muqadsa Nawaz — Full Stack Developer' },
  { path: 'projects/:slug', loadComponent: () => import('./pages/project-detail.component').then((m) => m.ProjectDetailComponent) },
  { path: 'admin/login', loadComponent: () => import('./admin/login.component').then((m) => m.LoginComponent), title: 'Admin sign in' },
  { path: 'admin', canActivate: [authGuard], loadComponent: () => import('./admin/dashboard.component').then((m) => m.DashboardComponent), title: 'Portfolio admin' },
  { path: '**', loadComponent: () => import('./pages/not-found.component').then((m) => m.NotFoundComponent), title: 'Page not found — Muqadsa Nawaz' },
];
