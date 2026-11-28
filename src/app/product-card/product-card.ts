import { Component, input, output } from '@angular/core';

type Product = { id: number; name: string; price: number };

@Component({
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  product = input.required<Product>();
  add = output<Product>();
}
