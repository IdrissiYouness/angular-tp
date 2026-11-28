import { Component, inject, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { PanierService } from '../panier-service';

type Product = { id: number; name: string; price: number };

@Component({
  imports: [ProductCard],
  selector: 'app-catalogue',
  styleUrl: './catalogue.css',
  templateUrl: './catalogue.html',
})
export class Catalogue {
  panierService = inject(PanierService);

  products = signal<Product[]>([
    { id: 1, name: 'T-shirt', price: 20 },
    { id: 2, name: 'Mug', price: 10 },
    { id: 3, name: 'Scarf', price: 40 }
  ]);

  addToPanier(product: Product) {
    this.panierService.ajouter(product);
  }
}
