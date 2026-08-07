import {
  MOCK_RESTAURANTS,
  MOCK_DISHES,
  Restaurant,
  Dish,
} from '@shared/constants/mockData';

export interface SearchResults {
  restaurants: Restaurant[];
  dishes: Dish[];
}

export const searchService = {
  search(query: string): SearchResults {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { restaurants: [], dishes: [] };
    }

    const matchingRestaurants = MOCK_RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisine.toLowerCase().includes(q)
    );

    const matchingDishes = MOCK_DISHES.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );

    return {
      restaurants: matchingRestaurants,
      dishes: matchingDishes,
    };
  },
};
