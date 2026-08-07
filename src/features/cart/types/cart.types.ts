import { Dish, Restaurant } from '@shared/constants/mockData';

export interface CartItem {
  id: string;
  dish: Dish;
  size: 'Regular' | 'Family Pack';
  addons: string[];
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Coupon {
  code: string;
  discountAmount: number;
  minOrder: number;
}

export interface CartState {
  items: CartItem[];
  restaurant: Restaurant | null;
  coupon: Coupon | null;
  itemSubtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  grandTotal: number;
}
