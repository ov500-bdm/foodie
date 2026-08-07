import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_DISHES, MOCK_RESTAURANTS, Dish } from '@shared/constants/mockData';
import { CartItem, Coupon, CartState } from '../types/cart.types';

interface CartContextType extends CartState {
  addItem: (dish: Dish, size?: 'Regular' | 'Family Pack', addons?: string[], quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// Initial demo cart items
const INITIAL_DEMO_ITEMS: CartItem[] = [
  {
    id: 'cart_1',
    dish: MOCK_DISHES[0], // Chicken Biryani
    size: 'Regular',
    addons: ['raita'],
    quantity: 1,
    unitPrice: 329,
    totalPrice: 329,
  },
  {
    id: 'cart_2',
    dish: MOCK_DISHES[1], // Paneer Tikka
    size: 'Regular',
    addons: [],
    quantity: 1,
    unitPrice: 249,
    totalPrice: 249,
  },
];

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(INITIAL_DEMO_ITEMS);
  const [restaurant] = useState(MOCK_RESTAURANTS[0]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  const [itemSubtotal, setItemSubtotal] = useState<number>(0);
  const [tax, setTax] = useState<number>(0);
  const [deliveryFee, setDeliveryFee] = useState<number>(30);
  const [discount, setDiscount] = useState<number>(0);
  const [grandTotal, setGrandTotal] = useState<number>(0);

  useEffect(() => {
    const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
    const calculatedTax = Math.round(subtotal * 0.05); // 5% GST
    const fee = subtotal > 500 || coupon?.code === 'FREEDEL' ? 0 : 30;

    let disc = 0;
    if (coupon) {
      disc = coupon.discountAmount;
    }

    const total = Math.max(0, subtotal + calculatedTax + fee - disc);

    setItemSubtotal(subtotal);
    setTax(calculatedTax);
    setDeliveryFee(fee);
    setDiscount(disc);
    setGrandTotal(total);
  }, [items, coupon]);

  const addItem = (
    dish: Dish,
    size: 'Regular' | 'Family Pack' = 'Regular',
    addons: string[] = [],
    quantity = 1
  ) => {
    let unit = dish.price;
    if (size === 'Family Pack') unit += 100;
    if (addons.includes('raita')) unit += 30;
    if (addons.includes('salan')) unit += 20;
    if (addons.includes('egg')) unit += 15;

    const newItem: CartItem = {
      id: `cart_${Date.now()}_${Math.random()}`,
      dish,
      size,
      addons,
      quantity,
      unitPrice: unit,
      totalPrice: unit * quantity,
    };

    setItems((prev) => [...prev, newItem]);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity: qty,
            totalPrice: item.unitPrice * qty,
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setCoupon(null);
  };

  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'WELCOME50') {
      setCoupon({ code: 'WELCOME50', discountAmount: 50, minOrder: 200 });
      return { success: true, message: 'Coupon WELCOME50 applied! Saved ₹50' };
    }
    if (cleanCode === 'FREEDEL') {
      setCoupon({ code: 'FREEDEL', discountAmount: 30, minOrder: 150 });
      return { success: true, message: 'Coupon FREEDEL applied! Free Delivery' };
    }
    return { success: false, message: 'Invalid coupon code. Try WELCOME50' };
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        restaurant,
        coupon,
        itemSubtotal,
        tax,
        deliveryFee,
        discount,
        grandTotal,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        totalItemCount,
      }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
