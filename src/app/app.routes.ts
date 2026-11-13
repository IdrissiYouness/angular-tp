import { Routes } from '@angular/router';
import { Main } from './main/main';
import { Example } from './example/example';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'example', component: Example },
  { path: '**', redirectTo: '' },
];
