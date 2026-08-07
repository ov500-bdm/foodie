export type OrderStatus = 'preparing' | 'delivered' | 'cancelled';

export interface OrderItemSummary {
  name: string;
  qty: number;
  price: number;
  isVeg: boolean;
}

export interface OrderRecord {
  id: string;
  restaurant: string;
  restaurantId: number;
  date: string;
  status: OrderStatus;
  items: OrderItemSummary[];
  subtotal: number;
  tax: number;
  delivery: number;
  discount: number;
  total: number;
}
