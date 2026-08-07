import { OrderRecord } from '../types/order.types';

export const MOCK_ORDERS: OrderRecord[] = [
  {
    id: 'FG-28471',
    restaurant: 'Spice Garden',
    restaurantId: 1,
    date: 'Today, 12:30 PM',
    status: 'preparing',
    items: [
      { name: 'Chicken Biryani', qty: 1, price: 299, isVeg: false },
      { name: 'Garlic Naan', qty: 2, price: 69, isVeg: true },
    ],
    subtotal: 437,
    tax: 22,
    delivery: 30,
    discount: 50,
    total: 439,
  },
  {
    id: 'FG-28392',
    restaurant: 'Paradise Biryani',
    restaurantId: 2,
    date: '25 Jul 2026, 8:15 PM',
    status: 'delivered',
    items: [
      { name: 'Hyderabadi Dum Biryani', qty: 2, price: 349, isVeg: false },
      { name: 'Seekh Kebab', qty: 1, price: 279, isVeg: false },
    ],
    subtotal: 977,
    tax: 49,
    delivery: 0,
    discount: 0,
    total: 1026,
  },
  {
    id: 'FG-28201',
    restaurant: 'Italiano Kitchen',
    restaurantId: 3,
    date: '22 Jul 2026, 1:00 PM',
    status: 'delivered',
    items: [
      { name: 'Margherita Pizza', qty: 1, price: 349, isVeg: true },
      { name: 'Penne Arrabbiata', qty: 1, price: 299, isVeg: true },
    ],
    subtotal: 648,
    tax: 32,
    delivery: 40,
    discount: 100,
    total: 620,
  },
  {
    id: 'FG-27980',
    restaurant: 'Green Bowl',
    restaurantId: 5,
    date: '18 Jul 2026, 12:00 PM',
    status: 'cancelled',
    items: [{ name: 'Buddha Bowl', qty: 1, price: 299, isVeg: true }],
    subtotal: 299,
    tax: 15,
    delivery: 20,
    discount: 0,
    total: 334,
  },
];

export const orderService = {
  getOngoingOrders(): OrderRecord[] {
    return MOCK_ORDERS.filter((o) => o.status === 'preparing');
  },

  getPastOrders(): OrderRecord[] {
    return MOCK_ORDERS.filter(
      (o) => o.status === 'delivered' || o.status === 'cancelled'
    );
  },
};
