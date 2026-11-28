import { Routes } from '@angular/router';
import { Catalogue } from './catalogue/catalogue';
import { Panier } from './panier/panier';

export const routes: Routes = [
  { path: '', redirectTo: 'catalogue', pathMatch: 'full' },
  { path: 'catalogue', component: Catalogue },
  { path: 'panier', component: Panier },
  { path: '**', redirectTo: '' },
];
