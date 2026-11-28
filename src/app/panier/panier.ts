import { Component, inject } from '@angular/core';
import { PanierService } from '../panier-service';

@Component({
  selector: 'app-panier',
  templateUrl: './panier.html',
  styleUrl: './panier.css',
})
export class Panier {
  panierService = inject(PanierService);
}
