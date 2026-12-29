import { Component, inject } from '@angular/core';
import { Panier as PanierService } from '../services/panier';

@Component({
  selector: 'app-panier',
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {
  panierService = inject(PanierService);
}
