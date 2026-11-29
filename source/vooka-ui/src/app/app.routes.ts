import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'VOOKA | Find a massage profile near you' },
  {
    path: 'browse',
    loadComponent: () => import('./pages/browse/browse').then((page) => page.BrowsePage),
    title: 'Browse massage profiles | VOOKA',
  },
  {
    path: 'profiles/:id',
    loadComponent: () =>
      import('./pages/profile-detail/profile-detail').then((page) => page.ProfileDetailPage),
    title: 'Massage profile | VOOKA',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((page) => page.AboutPage),
    title: 'About VOOKA',
  },
  {
    path: 'sign-in',
    loadComponent: () => import('./pages/sign-in/sign-in').then((page) => page.SignInPage),
    title: 'Sign in | VOOKA',
  },
  {
    path: 'therapists',
    loadComponent: () =>
      import('./pages/therapists/therapists').then((page) => page.TherapistsPage),
    title: 'For therapists | VOOKA',
  },
  { path: '**', redirectTo: '' },
];
