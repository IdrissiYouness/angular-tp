import { Routes } from '@angular/router';
import { Main } from './main/main';
import { Example } from './example/example';
import { Task } from './task/task';

export const routes: Routes = [
  { path: '', component: Main, pathMatch: 'full' },
  { path: 'example', component: Example },
  { path: 'tasks', component: Task },
  { path: '**', redirectTo: '' },
];
