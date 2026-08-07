import { orderService } from '../services/orderService';

describe('orderService', () => {
  it('returns ongoing preparing orders', () => {
    const ongoing = orderService.getOngoingOrders();
    expect(ongoing.length).toBeGreaterThan(0);
    expect(ongoing[0].status).toBe('preparing');
  });

  it('returns past delivered and cancelled orders', () => {
    const past = orderService.getPastOrders();
    expect(past.length).toBeGreaterThan(0);
    expect(['delivered', 'cancelled']).toContain(past[0].status);
  });
});
