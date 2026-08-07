export interface Category {
  id: number;
  name: string;
  emoji: string;
}

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  ratingCount: number;
  deliveryTime: string;
  deliveryFee: number;
  priceRange: string;
  isOpen: boolean;
  opensAt?: string;
  isFavorite: boolean;
  offer: string | null;
  description: string;
  gradient: string;
}

export interface Dish {
  id: number;
  name: string;
  restaurant: string;
  restaurantId: number;
  price: number;
  originalPrice: number | null;
  isVeg: boolean;
  rating: number;
  description: string;
  ingredients: string[];
  category: string;
  gradient: string;
}

export interface PromoBannerData {
  id: number;
  title: string;
  subtitle: string;
  code: string;
  bgGradient: string;
  emoji: string;
}

export const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: 'Biryani', emoji: '🍚' },
  { id: 2, name: 'Pizza', emoji: '🍕' },
  { id: 3, name: 'Burger', emoji: '🍔' },
  { id: 4, name: 'Chinese', emoji: '🥡' },
  { id: 5, name: 'Dessert', emoji: '🍰' },
  { id: 6, name: 'Thali', emoji: '🍽️' },
  { id: 7, name: 'Rolls', emoji: '🌯' },
  { id: 8, name: 'Dosa', emoji: '🥞' },
];

export const MOCK_BANNERS: PromoBannerData[] = [
  {
    id: 1,
    title: '50% OFF',
    subtitle: 'On your first 3 food orders',
    code: 'WELCOME50',
    bgGradient: '#FF5A3C',
    emoji: '🎉',
  },
  {
    id: 2,
    title: 'FREE Delivery',
    subtitle: 'On orders above ₹199 from top spots',
    code: 'FREEDEL',
    bgGradient: '#16A34A',
    emoji: '🚀',
  },
  {
    id: 3,
    title: 'Flat ₹100 OFF',
    subtitle: 'Weekend biryani specials',
    code: 'BIRYANI100',
    bgGradient: '#F59E0B',
    emoji: '🍲',
  },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 1,
    name: 'Spice Garden',
    cuisine: 'North Indian • Mughlai • Biryani',
    rating: 4.5,
    ratingCount: 1240,
    deliveryTime: '30-35 min',
    deliveryFee: 30,
    priceRange: '₹300 for two',
    isOpen: true,
    isFavorite: false,
    offer: '50% OFF up to ₹100',
    description:
      'Authentic North Indian cuisine with rich flavors and aromatic spices.',
    gradient: '#FF6B35',
  },
  {
    id: 2,
    name: 'Paradise Biryani',
    cuisine: 'Hyderabadi • Biryani • Kebabs',
    rating: 4.7,
    ratingCount: 3420,
    deliveryTime: '25-30 min',
    deliveryFee: 0,
    priceRange: '₹400 for two',
    isOpen: true,
    isFavorite: true,
    offer: 'FREE delivery',
    description: 'The legendary Hyderabadi biryani, now at your doorstep.',
    gradient: '#E44D26',
  },
  {
    id: 3,
    name: 'Italiano Kitchen',
    cuisine: 'Italian • Pizza • Pasta',
    rating: 4.3,
    ratingCount: 890,
    deliveryTime: '35-40 min',
    deliveryFee: 40,
    priceRange: '₹500 for two',
    isOpen: true,
    isFavorite: false,
    offer: '20% OFF on first order',
    description:
      'Handcrafted Italian classics made with imported ingredients.',
    gradient: '#2D5016',
  },
  {
    id: 4,
    name: 'Dragon Palace',
    cuisine: 'Chinese • Thai • Asian',
    rating: 4.1,
    ratingCount: 650,
    deliveryTime: '40-45 min',
    deliveryFee: 35,
    priceRange: '₹350 for two',
    isOpen: false,
    opensAt: '11:00 AM',
    isFavorite: false,
    offer: null,
    description: 'A journey through spicy Szechuan and Thai curries.',
    gradient: '#8B0000',
  },
  {
    id: 5,
    name: 'Green Bowl',
    cuisine: 'Healthy • Salads • Bowls',
    rating: 4.6,
    ratingCount: 420,
    deliveryTime: '20-25 min',
    deliveryFee: 20,
    priceRange: '₹250 for two',
    isOpen: true,
    isFavorite: false,
    offer: 'Flat ₹50 OFF',
    description: 'Nourishing bowls and fresh salads for healthy foodies.',
    gradient: '#16A34A',
  },
  {
    id: 6,
    name: 'Chai & Toast',
    cuisine: 'Cafe • Breakfast • Snacks',
    rating: 4.4,
    ratingCount: 780,
    deliveryTime: '15-20 min',
    deliveryFee: 15,
    priceRange: '₹200 for two',
    isOpen: true,
    isFavorite: true,
    offer: null,
    description: 'Fresh chai, crispy toasts, and all-day breakfast.',
    gradient: '#D4A574',
  },
];

export const MOCK_DISHES: Dish[] = [
  {
    id: 1,
    name: 'Chicken Biryani',
    restaurant: 'Spice Garden',
    restaurantId: 1,
    price: 299,
    originalPrice: 399,
    isVeg: false,
    rating: 4.6,
    description:
      'Fragrant basmati rice layered with tender marinated chicken and spices.',
    ingredients: ['Basmati Rice', 'Chicken', 'Saffron', 'Mint', 'Yogurt'],
    category: 'Biryani',
    gradient: '#F59E0B',
  },
  {
    id: 2,
    name: 'Paneer Tikka',
    restaurant: 'Spice Garden',
    restaurantId: 1,
    price: 249,
    originalPrice: null,
    isVeg: true,
    rating: 4.4,
    description: 'Cubes of cottage cheese grilled to perfection in a tandoor.',
    ingredients: ['Paneer', 'Bell Pepper', 'Onion', 'Spices'],
    category: 'Starters',
    gradient: '#EF4444',
  },
  {
    id: 3,
    name: 'Butter Chicken',
    restaurant: 'Spice Garden',
    restaurantId: 1,
    price: 329,
    originalPrice: null,
    isVeg: false,
    rating: 4.8,
    description: 'Tender chicken in a rich, creamy tomato gravy.',
    ingredients: ['Chicken', 'Tomato', 'Cream', 'Butter'],
    category: 'Main Course',
    gradient: '#DC2626',
  },
  {
    id: 6,
    name: 'Hyderabadi Dum Biryani',
    restaurant: 'Paradise Biryani',
    restaurantId: 2,
    price: 349,
    originalPrice: 449,
    isVeg: false,
    rating: 4.9,
    description: 'Iconic dum biryani slow-cooked to perfection.',
    ingredients: ['Basmati Rice', 'Mutton', 'Saffron', 'Fried Onions'],
    category: 'Biryani',
    gradient: '#B91C1C',
  },
  {
    id: 9,
    name: 'Margherita Pizza',
    restaurant: 'Italiano Kitchen',
    restaurantId: 3,
    price: 349,
    originalPrice: null,
    isVeg: true,
    rating: 4.5,
    description: 'Neapolitan pizza with tomato sauce, mozzarella, and basil.',
    ingredients: ['Dough', 'Mozzarella', 'Tomato Sauce', 'Basil'],
    category: 'Pizza',
    gradient: '#DC2626',
  },
  {
    id: 13,
    name: 'Buddha Bowl',
    restaurant: 'Green Bowl',
    restaurantId: 5,
    price: 299,
    originalPrice: null,
    isVeg: true,
    rating: 4.7,
    description: 'Quinoa bowl with roasted vegetables and tahini dressing.',
    ingredients: ['Quinoa', 'Avocado', 'Chickpeas', 'Tahini'],
    category: 'Bowls',
    gradient: '#16A34A',
  },
];
