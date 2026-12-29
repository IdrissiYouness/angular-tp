export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface PanierItem extends Product {
  quantity: number;
}
