import type { Effects } from './Card';

export interface Product {
  name: string;
  description: string;
  price: number;
  effects: Effects;
}

export interface Shop {
  name: string;
  greeting: string;
  /** Ids em `products`. */
  productIds: string[];
}
