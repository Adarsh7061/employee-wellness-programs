import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./components/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./components/register/register').then(m => m.Register) },
  {
    path: '',
    loadComponent: () => import('./components/layout/layout').then(m => m.Layout),
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'programs', loadComponent: () => import('./components/programs/programs').then(m => m.Programs) },
      { path: 'programs/:id', loadComponent: () => import('./components/program-detail/program-detail').then(m => m.ProgramDetail) },
      { path: 'my-enrollments', loadComponent: () => import('./components/my-enrollments/my-enrollments').then(m => m.MyEnrollments) },
      { path: 'assessments', loadComponent: () => import('./components/assessments/assessments').then(m => m.Assessments) },
      {
        path: 'admin/programs/create',
        canActivate: [adminGuard],
        loadComponent: () => import('./components/create-program/create-program').then(m => m.CreateProgram)
      }
    ]
  },
  { path: '**', redirectTo: '/dashboard' }
];
