import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'VOOKA | Find nearby' },
  { path: 'about', component: AboutPage, title: 'About VOOKA' },
  { path: '**', redirectTo: '' },
];
