import { searchService } from '../services/searchService';

describe('searchService', () => {
  it('returns empty results for empty query', () => {
    const res = searchService.search('');
    expect(res.restaurants.length).toBe(0);
    expect(res.dishes.length).toBe(0);
  });

  it('filters restaurants and dishes matching keyword', () => {
    const res = searchService.search('biryani');
    expect(res.dishes.length).toBeGreaterThan(0);
    expect(res.dishes[0].name.toLowerCase()).toContain('biryani');
  });

  it('handles case-insensitive search', () => {
    const res = searchService.search('PIZZA');
    expect(res.dishes.length).toBeGreaterThan(0);
  });
});
