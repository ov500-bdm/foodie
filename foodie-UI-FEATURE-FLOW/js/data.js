// ============================================
// FoodieGo Mock Data
// ============================================

const MOCK_DATA = {
  user: {
    name: 'Sanjay',
    phone: '+91 98765 43210',
    email: 'sanjay@email.com',
    avatar: 'S',
    isLoggedIn: true,
    addresses: [
      { id: 1, type: 'Home', icon: 'home', address: '42, Maple Street, Koramangala', city: 'Bangalore, 560034', isDefault: true },
      { id: 2, type: 'Office', icon: 'briefcase', address: '7th Floor, Tower B, Prestige Tech Park', city: 'Bangalore, 560066', isDefault: false }
    ]
  },

  categories: [
    { id: 1, name: 'Biryani', emoji: '🍚' },
    { id: 2, name: 'Pizza', emoji: '🍕' },
    { id: 3, name: 'Burger', emoji: '🍔' },
    { id: 4, name: 'Chinese', emoji: '🥡' },
    { id: 5, name: 'Dessert', emoji: '🍰' },
    { id: 6, name: 'Thali', emoji: '🍽️' },
    { id: 7, name: 'Rolls', emoji: '🌯' },
    { id: 8, name: 'Dosa', emoji: '🥞' }
  ],

  restaurants: [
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
      description: 'Authentic North Indian cuisine with rich flavors and aromatic spices. Our chefs bring traditional recipes with a modern twist.',
      gradient: 'linear-gradient(135deg, #FF6B35, #F7C59F)'
    },
    {
      id: 2,
      name: 'Paradise Biryani',
      cuisine: 'Hyderabadi • Biryani • Kebabs',
      rating: 4.7,
      ratingCount: 3420,
      deliveryTime: '25-30 min',
      deliveryFee: 25,
      priceRange: '₹400 for two',
      isOpen: true,
      isFavorite: true,
      offer: 'FREE delivery',
      description: 'The legendary Hyderabadi biryani, now at your doorstep. Slow-cooked with premium basmati rice and authentic spices.',
      gradient: 'linear-gradient(135deg, #E44D26, #F16529)'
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
      description: 'Handcrafted Italian classics made with imported ingredients. Wood-fired pizzas and fresh pasta daily.',
      gradient: 'linear-gradient(135deg, #2D5016, #6B8E23)'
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
      description: 'A journey through Asian flavors. From spicy Szechuan to delicate Thai curries, we bring the East to your plate.',
      gradient: 'linear-gradient(135deg, #8B0000, #CD5C5C)'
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
      description: 'Nourishing bowls and fresh salads for the health-conscious foodie. Organic, locally sourced ingredients.',
      gradient: 'linear-gradient(135deg, #16A34A, #86EFAC)'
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
      description: 'Your favorite neighborhood cafe. Fresh chai, crispy toasts, and all-day breakfast favorites.',
      gradient: 'linear-gradient(135deg, #D4A574, #8B6914)'
    }
  ],

  dishes: [
    { id: 1, name: 'Chicken Biryani', restaurant: 'Spice Garden', restaurantId: 1, price: 299, originalPrice: 399, isVeg: false, rating: 4.6, description: 'Fragrant basmati rice layered with tender marinated chicken, slow-cooked with aromatic spices and saffron.', ingredients: ['Basmati Rice', 'Chicken', 'Saffron', 'Mint', 'Yogurt', 'Ghee'], category: 'Biryani', gradient: 'linear-gradient(135deg, #F59E0B, #D97706)' },
    { id: 2, name: 'Paneer Tikka', restaurant: 'Spice Garden', restaurantId: 1, price: 249, originalPrice: null, isVeg: true, rating: 4.4, description: 'Succulent cubes of cottage cheese marinated in spiced yogurt and grilled to perfection in a tandoor.', ingredients: ['Paneer', 'Bell Pepper', 'Onion', 'Yogurt', 'Spices'], category: 'Starters', gradient: 'linear-gradient(135deg, #EF4444, #F97316)' },
    { id: 3, name: 'Butter Chicken', restaurant: 'Spice Garden', restaurantId: 1, price: 329, originalPrice: null, isVeg: false, rating: 4.8, description: 'Tender chicken pieces in a rich, creamy tomato-based gravy with butter and aromatic spices.', ingredients: ['Chicken', 'Tomato', 'Cream', 'Butter', 'Fenugreek'], category: 'Main Course', gradient: 'linear-gradient(135deg, #DC2626, #F87171)' },
    { id: 4, name: 'Dal Makhani', restaurant: 'Spice Garden', restaurantId: 1, price: 199, originalPrice: null, isVeg: true, rating: 4.5, description: 'Black lentils slow-cooked overnight with butter, cream, and a blend of spices.', ingredients: ['Black Lentils', 'Butter', 'Cream', 'Tomato', 'Ginger'], category: 'Main Course', gradient: 'linear-gradient(135deg, #92400E, #D97706)' },
    { id: 5, name: 'Garlic Naan', restaurant: 'Spice Garden', restaurantId: 1, price: 69, originalPrice: null, isVeg: true, rating: 4.3, description: 'Soft, pillowy naan bread topped with minced garlic and fresh coriander, baked in a tandoor.', ingredients: ['Flour', 'Garlic', 'Butter', 'Coriander'], category: 'Breads', gradient: 'linear-gradient(135deg, #D4A574, #E8C89E)' },
    { id: 6, name: 'Hyderabadi Dum Biryani', restaurant: 'Paradise Biryani', restaurantId: 2, price: 349, originalPrice: 449, isVeg: false, rating: 4.9, description: 'The iconic Hyderabadi dum biryani — basmati rice and succulent meat sealed and slow-cooked to perfection.', ingredients: ['Basmati Rice', 'Mutton', 'Saffron', 'Rose Water', 'Fried Onions'], category: 'Biryani', gradient: 'linear-gradient(135deg, #B91C1C, #EF4444)' },
    { id: 7, name: 'Veg Biryani', restaurant: 'Paradise Biryani', restaurantId: 2, price: 249, originalPrice: null, isVeg: true, rating: 4.3, description: 'Aromatic vegetable biryani with mixed seasonal vegetables, nuts, and fragrant spices.', ingredients: ['Basmati Rice', 'Mixed Vegetables', 'Cashews', 'Mint'], category: 'Biryani', gradient: 'linear-gradient(135deg, #16A34A, #4ADE80)' },
    { id: 8, name: 'Seekh Kebab', restaurant: 'Paradise Biryani', restaurantId: 2, price: 279, originalPrice: null, isVeg: false, rating: 4.5, description: 'Minced lamb mixed with herbs and spices, skewered and grilled over charcoal.', ingredients: ['Lamb', 'Onion', 'Green Chili', 'Ginger', 'Garam Masala'], category: 'Starters', gradient: 'linear-gradient(135deg, #78350F, #A16207)' },
    { id: 9, name: 'Margherita Pizza', restaurant: 'Italiano Kitchen', restaurantId: 3, price: 349, originalPrice: null, isVeg: true, rating: 4.5, description: 'Classic Neapolitan pizza with San Marzano tomato sauce, fresh mozzarella, and basil leaves.', ingredients: ['Dough', 'Mozzarella', 'Tomato Sauce', 'Basil', 'Olive Oil'], category: 'Pizza', gradient: 'linear-gradient(135deg, #DC2626, #FCA5A5)' },
    { id: 10, name: 'Penne Arrabbiata', restaurant: 'Italiano Kitchen', restaurantId: 3, price: 299, originalPrice: null, isVeg: true, rating: 4.2, description: 'Al dente penne pasta tossed in a spicy tomato sauce with garlic and red chili flakes.', ingredients: ['Penne Pasta', 'Tomato', 'Garlic', 'Red Chili', 'Parsley'], category: 'Pasta', gradient: 'linear-gradient(135deg, #EA580C, #FB923C)' },
    { id: 11, name: 'Chicken Alfredo', restaurant: 'Italiano Kitchen', restaurantId: 3, price: 379, originalPrice: null, isVeg: false, rating: 4.4, description: 'Creamy fettuccine pasta with grilled chicken, parmesan, and white sauce.', ingredients: ['Fettuccine', 'Chicken', 'Cream', 'Parmesan', 'Garlic'], category: 'Pasta', gradient: 'linear-gradient(135deg, #F5F5DC, #D4A574)' },
    { id: 12, name: 'Schezwan Noodles', restaurant: 'Dragon Palace', restaurantId: 4, price: 199, originalPrice: null, isVeg: false, rating: 4.0, description: 'Stir-fried hakka noodles tossed in fiery Schezwan sauce with vegetables and egg.', ingredients: ['Noodles', 'Egg', 'Schezwan Sauce', 'Vegetables', 'Soy Sauce'], category: 'Noodles', gradient: 'linear-gradient(135deg, #B91C1C, #F97316)' },
    { id: 13, name: 'Buddha Bowl', restaurant: 'Green Bowl', restaurantId: 5, price: 299, originalPrice: null, isVeg: true, rating: 4.7, description: 'A nourishing bowl with quinoa, roasted vegetables, avocado, chickpeas, and tahini dressing.', ingredients: ['Quinoa', 'Avocado', 'Chickpeas', 'Sweet Potato', 'Tahini'], category: 'Bowls', gradient: 'linear-gradient(135deg, #16A34A, #BEF264)' },
    { id: 14, name: 'Masala Chai', restaurant: 'Chai & Toast', restaurantId: 6, price: 49, originalPrice: null, isVeg: true, rating: 4.8, description: 'Traditional Indian chai brewed with fresh ginger, cardamom, and premium Assam tea leaves.', ingredients: ['Tea Leaves', 'Milk', 'Ginger', 'Cardamom', 'Sugar'], category: 'Beverages', gradient: 'linear-gradient(135deg, #92400E, #F59E0B)' },
    { id: 15, name: 'Gulab Jamun', restaurant: 'Spice Garden', restaurantId: 1, price: 129, originalPrice: null, isVeg: true, rating: 4.6, description: 'Soft, melt-in-your-mouth milk dumplings soaked in rose-flavored sugar syrup.', ingredients: ['Khoya', 'Sugar', 'Rose Water', 'Cardamom', 'Saffron'], category: 'Desserts', gradient: 'linear-gradient(135deg, #9D174D, #F472B6)' }
  ],

  orders: [
    {
      id: 'FG-28471',
      restaurant: 'Spice Garden',
      restaurantId: 1,
      date: '27 Jul 2026, 12:30 PM',
      status: 'preparing',
      items: [
        { name: 'Chicken Biryani', qty: 1, price: 299, isVeg: false },
        { name: 'Garlic Naan', qty: 2, price: 69, isVeg: true }
      ],
      subtotal: 437,
      tax: 22,
      delivery: 30,
      discount: 50,
      total: 439
    },
    {
      id: 'FG-28392',
      restaurant: 'Paradise Biryani',
      restaurantId: 2,
      date: '25 Jul 2026, 8:15 PM',
      status: 'delivered',
      items: [
        { name: 'Hyderabadi Dum Biryani', qty: 2, price: 349, isVeg: false },
        { name: 'Seekh Kebab', qty: 1, price: 279, isVeg: false }
      ],
      subtotal: 977,
      tax: 49,
      delivery: 0,
      discount: 0,
      total: 1026
    },
    {
      id: 'FG-28201',
      restaurant: 'Italiano Kitchen',
      restaurantId: 3,
      date: '22 Jul 2026, 1:00 PM',
      status: 'delivered',
      items: [
        { name: 'Margherita Pizza', qty: 1, price: 349, isVeg: true },
        { name: 'Penne Arrabbiata', qty: 1, price: 299, isVeg: true }
      ],
      subtotal: 648,
      tax: 32,
      delivery: 40,
      discount: 100,
      total: 620
    },
    {
      id: 'FG-27980',
      restaurant: 'Green Bowl',
      restaurantId: 5,
      date: '18 Jul 2026, 12:00 PM',
      status: 'cancelled',
      items: [
        { name: 'Buddha Bowl', qty: 1, price: 299, isVeg: true }
      ],
      subtotal: 299,
      tax: 15,
      delivery: 20,
      discount: 0,
      total: 334
    }
  ],

  notifications: [
    { id: 1, type: 'order', icon: '📦', title: 'Order Preparing', text: 'Your order #FG-28471 from Spice Garden is being prepared', time: '5 min ago', unread: true, bg: '#FFF3E0' },
    { id: 2, type: 'promo', icon: '🎉', title: '50% OFF Weekend Special!', text: 'Use code WEEKEND50 on orders above ₹300', time: '1 hour ago', unread: true, bg: '#FFF0F0' },
    { id: 3, type: 'order', icon: '✅', title: 'Order Delivered', text: 'Your order #FG-28392 from Paradise Biryani has been delivered', time: '2 days ago', unread: false, bg: '#E8F5E9' },
    { id: 4, type: 'offer', icon: '🔥', title: 'New Restaurant Alert', text: 'Green Bowl just launched near you! Get 20% off your first order', time: '3 days ago', unread: false, bg: '#E3F2FD' },
    { id: 5, type: 'promo', icon: '💰', title: 'Cashback Earned!', text: 'You earned ₹50 cashback on your last order. Use it on your next order!', time: '5 days ago', unread: false, bg: '#FFF8E1' }
  ],

  reviews: [
    { id: 1, name: 'Priya M.', avatar: 'PM', rating: 5, text: 'The biryani was absolutely divine! Perfect blend of spices and the meat was so tender. Will order again!', date: '2 days ago' },
    { id: 2, name: 'Rahul K.', avatar: 'RK', rating: 4, text: 'Good food, decent portions. Delivery was a bit late but the taste made up for it.', date: '1 week ago' },
    { id: 3, name: 'Anita S.', avatar: 'AS', rating: 5, text: 'Best paneer tikka in town! Perfectly charred and smoky. The mint chutney is to die for.', date: '2 weeks ago' }
  ],

  recentSearches: ['Biryani', 'Pizza', 'Butter Chicken', 'Ice Cream'],
  trendingSearches: ['Chicken Biryani', 'Margherita Pizza', 'Masala Dosa', 'Pasta', 'Momos', 'Burger', 'Rolls', 'Fries']
};

// Food gradient colors for placeholder images
const FOOD_GRADIENTS = [
  'linear-gradient(135deg, #FF6B35, #F7C59F)',
  'linear-gradient(135deg, #E44D26, #F16529)',
  'linear-gradient(135deg, #2D5016, #6B8E23)',
  'linear-gradient(135deg, #8B0000, #CD5C5C)',
  'linear-gradient(135deg, #16A34A, #86EFAC)',
  'linear-gradient(135deg, #D4A574, #8B6914)',
  'linear-gradient(135deg, #F59E0B, #D97706)',
  'linear-gradient(135deg, #DC2626, #F87171)',
  'linear-gradient(135deg, #7C3AED, #C084FC)',
  'linear-gradient(135deg, #0891B2, #67E8F9)'
];
