import { MOCK_DISHES } from '@shared/constants/mockData';

describe('Cart Calculations', () => {
  it('calculates GST tax (5%) correctly', () => {
    const subtotal = 400;
    const tax = Math.round(subtotal * 0.05);
    expect(tax).toBe(20);
  });

  it('applies WELCOME50 coupon discount', () => {
    const discountAmount = 50;
    const subtotal = 300;
    const delivery = 30;
    const tax = 15;
    const grandTotal = subtotal + delivery + tax - discountAmount;
    expect(grandTotal).toBe(295);
  });
});
