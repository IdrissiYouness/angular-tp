import { computed, Service, signal } from '@angular/core';

type Product = { id: number; name: string; price: number };
type PanierItem = Product & { quantity: number };

@Service()
export class PanierService {
  produits = signal<PanierItem[]>([]);
  total = computed(() => this.produits().reduce((sum, item) => sum + item.price * item.quantity, 0));

  ajouter(product: Product) {
    this.produits.update(items => {
      const existing = items.find(item => item.id === product.id);
      return existing
        ? items.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }];
    });
  }

  vider() {
    this.produits.set([]);
  }
}
