import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Panier } from '../services/panier';
import { Product } from '../product';
import { PersonList } from '../person-list/person-list';

@Component({
  imports: [ProductCard, PersonList],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  panierService = inject(Panier);

  addToPanier(product: Product): void {
    this.panierService.ajouter(product);
  }
}
