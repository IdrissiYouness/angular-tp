import { computed, Service, signal } from '@angular/core';
import { PanierItem, Product } from '../product';

@Service()
export class Panier {
  products = signal<Product[]>([
    { id: 1, name: 'T-shirt', price: 20 },
    { id: 2, name: 'Mug', price: 10 },
    { id: 3, name: 'Scarf', price: 40 },
  ]);

  panier = signal<PanierItem[]>([]);
  nombreArticles = computed(() => this.panier().reduce((sum, item) => sum + item.quantity, 0));
  total = computed(() => this.panier().reduce((sum, item) => sum + item.price * item.quantity, 0));

  ajouter(product: Product): void {
    this.panier.update(items => {
      const existing = items.find(item => item.id === product.id);
      return existing
        ? items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }];
    });
  }

  vider(): void {
    this.panier.set([]);
  }
}
