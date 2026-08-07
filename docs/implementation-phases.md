# FoodieGo — Implementation Phases

> Incremental development plan derived from the UI prototype in `foodie-UI-FEATURE-FLOW/`.
> Each phase delivers a usable, testable vertical slice of the app.

---

## Phase Overview

| Phase | Name                           | Screens                                      | Est. Duration |
| ----- | ------------------------------ | -------------------------------------------- | ------------- |
| 1     | Foundation & Navigation Shell  | Splash                                       | 1 week        |
| 2     | Authentication                 | Login, OTP Verification                      | 1 week        |
| 3     | Home & Discovery               | Home, Restaurant Listing                     | 1.5 weeks     |
| 4     | Restaurant & Food Details      | Restaurant Details, Food Details              | 1.5 weeks     |
| 5     | Search                         | Search (with recent, trending, live results)  | 1 week        |
| 6     | Cart & Checkout                | Cart, Checkout, Order Success                 | 1.5 weeks     |
| 7     | Orders & Tracking              | My Orders (ongoing + past)                    | 1 week        |
| 8     | Profile & Settings             | Profile, Wishlist, Notifications              | 1 week        |
| 9     | Reviews & Ratings              | Write Review                                  | 0.5 weeks     |
| 10    | Polish & Launch Prep           | Animations, error states, a11y, performance   | 1.5 weeks     |

---

## Phase 1 — Foundation & Navigation Shell

**Goal**: Set up the project infrastructure, design system, and navigation skeleton so all future screens plug in seamlessly.

### Deliverables

- [ ] **Project scaffolding** — Configure path aliases (`@app/`, `@features/`, `@shared/`, `@assets/`) in `tsconfig.json` and `babel.config.js`.
- [ ] **Design system** — Create `shared/theme/` with all design tokens from the prototype:
  - `colors.ts` — Full color palette (primary, secondary, accent, semantic, text, borders)
  - `typography.ts` — Font sizes, weights, line heights (Inter font family)
  - `spacing.ts` — 8pt grid spacing scale
  - `shadows.ts` — Shadow presets (sm, md, lg, nav, primary)
  - `index.ts` — Unified theme export
- [ ] **Shared components** — Build the foundational reusable components:
  - `Button` (primary, secondary, ghost, small variants)
  - `TopBar` (back button, title, optional right action)
  - `BottomNav` (5-tab bar: Home, Search, Cart, Orders, Profile with badge support)
  - `LoadingSpinner`
  - `Toast` notification
- [ ] **Navigation shell** — Set up React Navigation with the full navigator structure:
  - `RootStack` → `SplashScreen`, `AuthStack`, `MainTabs`
  - `MainTabs` → 5 tabs with nested stacks
  - Placeholder screens for each route
- [ ] **Splash screen** — Implement the animated splash with logo, app name, tagline, "Get Started" button, and "Skip for now" link.

### Acceptance Criteria

- App launches and displays the splash screen.
- "Get Started" navigates to LoginScreen (placeholder).
- "Skip for now" navigates to HomeScreen (placeholder).
- Bottom tab navigation works across all 5 tabs.
- All placeholder screens render their name.

### Technical Notes

- Install core dependencies: `react-navigation`, `react-native-safe-area-context`, `react-native-screens`, `react-native-reanimated`, `react-native-vector-icons`.
- The splash screen animation from the prototype uses `splash-logo-animate`, `splash-text-animate`, and `splash-btn-animate` CSS classes — replicate with Reanimated `FadeIn` / `SlideInUp` animations.

---

## Phase 2 — Authentication

**Goal**: Implement phone-based OTP login flow and guest skip functionality.

### Deliverables

- [ ] **Auth context** — Create `AuthProvider` with state: `{ isLoggedIn, user, isLoading }`.
- [ ] **Login screen** — Phone number input with `🇮🇳 +91` prefix, "Continue" button, Google sign-in button (UI only), "Skip for now" link.
- [ ] **OTP screen** — 4-digit OTP input with auto-focus advance, countdown timer (resend), back navigation, "Verify & Continue" button.
- [ ] **Auth service** — API service for sending OTP and verifying (mock implementation initially).
- [ ] **Auth persistence** — Store auth token in MMKV, auto-login on app restart.
- [ ] **Guest mode** — Allow app usage without login; prompt login at checkout.
- [ ] **Login modal** — Bottom sheet modal that prompts "Login to Continue" for guest users at protected actions.

### Acceptance Criteria

- User can enter phone number and navigate to OTP screen.
- OTP input auto-advances focus between boxes.
- Successful verification navigates to Home.
- "Skip" saves guest state and navigates to Home.
- App remembers login state across restarts.
- Guest users see login prompt when attempting checkout.

### UI Reference

- Screens: `#login`, `#login-otp`, `#login-modal` in `index.html`

---

## Phase 3 — Home & Discovery

**Goal**: Build the home screen — the primary entry point users interact with most.

### Deliverables

- [ ] **Home header** — Greeting with time-of-day logic ("Good morning/afternoon/evening"), user name, and avatar (navigates to Profile).
- [ ] **Search bar** — Tappable search bar that navigates to the Search screen (read-only on Home).
- [ ] **Promo banner carousel** — Horizontally scrollable banners with gradient backgrounds, auto-scroll with dot indicators.
- [ ] **Category grid** — "What's on your mind?" section with 8 food categories (emoji + label).
- [ ] **Popular restaurants section** — Horizontal scroll of `RestaurantCard` components with image, name, cuisine, rating, delivery time, delivery fee, offer badge, favorite button.
- [ ] **Recommended dishes section** — Horizontal scroll of `FoodCard` components with image, veg/non-veg indicator, name, restaurant, price, "ADD" button.
- [ ] **Top rated section** — Vertical list of restaurant cards.
- [ ] **Restaurant listing screen** — Full grid of all restaurants with filter chips (All, Rating 4.0+, Pure Veg, Fast Delivery, Offers). Handle closed restaurants (greyed out with "Opens at" time).

### Shared Components to Build

- [ ] `RestaurantCard` — Reusable card with image, badge, favorite, info (used in Home, Listing, Search)
- [ ] `FoodCard` — Compact food item card (used in Home, Search)
- [ ] `CategoryChip` — Emoji + label chip
- [ ] `PromoBanner` — Gradient banner card
- [ ] `FilterChip` — Toggleable filter chip
- [ ] `SectionHeader` — "Title + See All" pattern
- [ ] `VegIndicator` / `NonVegIndicator` — Green/red dot indicators

### Acceptance Criteria

- Home screen matches the prototype layout and visual design.
- Banner carousel scrolls and dot indicators update.
- Tapping a restaurant navigates to Restaurant Details (placeholder).
- Tapping a food item navigates to Food Details (placeholder).
- Tapping "See All" navigates to Restaurant Listing.
- Filter chips toggle on/off on the listing screen.
- Closed restaurants show disabled state.

### UI Reference

- Screens: `#home`, `#restaurant-listing` in `index.html`
- Use mock data from `MOCK_DATA.restaurants`, `MOCK_DATA.categories`, `MOCK_DATA.dishes`

---

## Phase 4 — Restaurant & Food Details

**Goal**: Implement the detailed views where users explore menus and customize food items.

### Deliverables

- [ ] **Restaurant details screen**:
  - Cover image with gradient overlay, back/favorite/share buttons
  - Restaurant info: name, cuisine, rating badge, delivery time, price range
  - Offer tag with coupon code
  - Veg/Non-veg/All filter toggles
  - Menu category chips (Popular, Starters, Main Course, Breads, Desserts)
  - Menu items list: `FoodCardHorizontal` with image, name, description, price, original price, rating, "ADD" button
  - Reviews preview section (2 reviews with avatar, stars, text)
  - "Write a Review" link
- [ ] **Food details screen**:
  - Large food image with back/share buttons
  - Food name with veg/non-veg indicator
  - Description, price (with original price strike-through if discounted)
  - Ingredients tag list
  - "Choose Size" customization (radio: Regular / Family Pack)
  - "Extra Add-ons" (checkboxes: Extra Raita, Extra Salan, Boiled Egg)
  - Quantity stepper (−/+)
  - Sticky "Add to Cart — ₹X" button with dynamic price calculation

### Shared Components to Build

- [ ] `FoodCardHorizontal` — Full-width menu item card (image right, info left)
- [ ] `QuantityStepper` — (−) qty (+) control
- [ ] `RadioOption` — Single-select option row with price
- [ ] `CheckboxOption` — Multi-select option row with price
- [ ] `ReviewItem` — Review card (avatar, name, stars, text, date)
- [ ] `RatingBadge` — Green badge with star + number
- [ ] `StickyBottom` — Sticky bottom bar wrapper
- [ ] `CoverImage` — Image with gradient overlay and action buttons
- [ ] `IngredientTag` — Pill tag with emoji + text

### Acceptance Criteria

- Restaurant screen shows full menu organized by categories.
- Veg/Non-veg filter toggles hide/show menu items accordingly.
- Food details screen calculates total price based on size + add-ons + quantity.
- "Add to Cart" adds the item to the cart context and navigates back.
- Reviews section renders correctly.

### UI Reference

- Screens: `#restaurant-details`, `#food-details` in `index.html`

---

## Phase 5 — Search

**Goal**: Full-text search across dishes and restaurants with recent and trending suggestions.

### Deliverables

- [ ] **Search screen**:
  - Auto-focus search input with clear button
  - Default state: Recent searches (with clear all), Trending tags, Popular restaurants
  - Live results: Filtered dishes and restaurants as user types
  - Empty state: Illustration + "No results found" message + "Browse Categories" CTA
- [ ] **Search service** — Client-side search against mock data; later replace with API.
- [ ] **Recent searches** — Persist in MMKV, max 10 items, clear all functionality.

### Acceptance Criteria

- Search input auto-focuses when screen mounts.
- Typing filters results in real-time.
- Tapping a recent search pre-fills the input.
- Trending tags navigate to pre-filtered results.
- Empty state shows when no matches found.
- Recent searches persist across app restarts.

### UI Reference

- Screen: `#search` in `index.html`
- Data: `MOCK_DATA.recentSearches`, `MOCK_DATA.trendingSearches`

---

## Phase 6 — Cart & Checkout

**Goal**: Complete purchase flow from cart review to order placement.

### Deliverables

- [ ] **Cart context** — `CartProvider` with reducer actions: `ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QUANTITY`, `CLEAR_CART`, `APPLY_COUPON`.
- [ ] **Cart screen**:
  - Restaurant header (icon, name, location)
  - Cart items list with customization details, quantity stepper, price
  - Coupon section with text input and "Apply" button, success/error states
  - Bill details: Item Total, Delivery Fee, Taxes & Charges, Coupon Discount, Grand Total
  - Sticky "Proceed to Checkout" button with item count and total
- [ ] **Checkout screen**:
  - Delivery address selection (Home/Office radio cards + "Add New Address")
  - Contact number input
  - Delivery instructions textarea
  - Payment method (Cash on Delivery / Online Payment radio options)
  - Total amount summary
  - Sticky "Place Order — ₹X" button
  - Payment failure modal (icon, message, "Retry" / "Switch to COD" buttons)
- [ ] **Order success screen**:
  - Animated checkmark (scale-in animation)
  - "Order Placed! 🎉" title
  - Order ID
  - Estimated delivery time
  - "Continue Shopping" and "Track Order" buttons
- [ ] **Cart badge** — Bottom nav cart icon shows item count badge, updated reactively.

### Acceptance Criteria

- Adding items from Food Details updates cart count in bottom nav badge.
- Cart shows correct item totals with customizations.
- Coupon "WELCOME50" applies ₹50 discount with success message.
- Invalid coupon shows error state.
- Quantity changes recalculate all totals.
- Checkout validates required fields before allowing order placement.
- "Place Order" shows loading state, then navigates to success screen.
- Payment failure modal allows retry or switch to COD.
- Order success screen shows correct order ID and estimated time.

### UI Reference

- Screens: `#cart`, `#checkout`, `#order-success`, `#payment-failure-modal` in `index.html`

---

## Phase 7 — Orders & Tracking

**Goal**: Order history with ongoing and past order views.

### Deliverables

- [ ] **Orders screen**:
  - Tab bar: "Ongoing" / "Past Orders"
  - Order cards with: restaurant name, date, status badge (Preparing/Delivered/Cancelled), items list with veg/non-veg indicators, total, order ID
  - "Reorder" button on past orders
- [ ] **Order status badges**:
  - Preparing: yellow/orange badge
  - Delivered: green badge with checkmark
  - Cancelled: red badge with X
- [ ] **Reorder flow** — Tapping "Reorder" adds same items to cart and navigates to cart.
- [ ] **Order service** — API calls for fetching order history (mock initially).

### Acceptance Criteria

- Ongoing tab shows active orders.
- Past Orders tab shows delivered and cancelled orders.
- Status badges render with correct colors and icons.
- "Reorder" adds items to cart correctly.
- Newly placed orders appear in the ongoing tab.

### UI Reference

- Screen: `#orders` in `index.html`
- Data: `MOCK_DATA.orders`

---

## Phase 8 — Profile & Settings

**Goal**: User profile management, wishlist, and notification center.

### Deliverables

- [ ] **Profile screen**:
  - Profile header: avatar (initial letter), name, phone, "Edit" button
  - Menu sections:
    - General: My Wishlist, Saved Addresses, Payment Methods, Notifications
    - Notification Preferences: Order Updates (toggle), Promotions (toggle), Offers (toggle)
    - Support: Help & Support, Privacy Policy
  - Logout button
  - App version footer
- [ ] **Wishlist screen**:
  - Tab bar: "Restaurants" / "Dishes"
  - Grid of saved items with remove (heart) button
  - Tapping a wishlist item navigates to its detail screen
- [ ] **Notifications screen**:
  - Grouped by date: "Today", "This Week"
  - Notification cards: colored icon, title, description, time
  - Unread indicator (bold text, left border)
- [ ] **Wishlist context** — Persist favorites in MMKV.
- [ ] **Notification preferences** — Toggle switches with MMKV persistence.

### Acceptance Criteria

- Profile shows correct user info.
- Toggling notification preferences persists across restarts.
- Wishlist shows favorited restaurants/dishes.
- Removing from wishlist updates heart state globally.
- Notifications show unread indicators for new items.
- "Logout" clears session and navigates to Login.

### UI Reference

- Screens: `#profile`, `#wishlist`, `#notifications` in `index.html`

---

## Phase 9 — Reviews & Ratings

**Goal**: Allow users to submit reviews for restaurants after placing orders.

### Deliverables

- [ ] **Review screen** (modal presentation):
  - Restaurant info header (icon, name, order ID)
  - Star rating selector (1–5 interactive stars with label: Terrible/Bad/Okay/Great/Excellent)
  - Review text area
  - Photo upload section (camera icon + add icon placeholders)
  - Sticky "Submit Review" button
  - Toast notification on successful submission
- [ ] **Review service** — API call for submitting reviews (mock initially).

### Acceptance Criteria

- Star rating is interactive — tapping a star highlights it and all stars to its left.
- Rating label updates dynamically (e.g., 4 stars → "Great").
- Review text area accepts multi-line input.
- "Submit Review" shows success toast and navigates back.
- Submitted reviews appear in the restaurant's reviews section.

### UI Reference

- Screen: `#reviews` in `index.html`
- Data: `MOCK_DATA.reviews`

---

## Phase 10 — Polish & Launch Prep

**Goal**: Animations, edge cases, accessibility, performance optimization, and final QA.

### Deliverables

- [ ] **Animations**:
  - Screen transitions (slide-in from right, modal slide-up)
  - Staggered list item animations (restaurant cards, order cards)
  - Ripple effect on buttons (from prototype's `ripple` class)
  - Scale-in for success checkmark
  - Fade-in-up for success screen elements
  - Skeleton loading placeholders for data-dependent sections
- [ ] **Error handling**:
  - Network error screen with retry
  - Empty cart state
  - No orders state
  - API timeout handling
- [ ] **Accessibility audit**:
  - All labels and roles applied
  - Screen reader flow tested
  - Color contrast verified
- [ ] **Performance optimization**:
  - Profile with Flipper, fix any jank
  - Optimize FlatList `getItemLayout` for fixed-height items
  - Verify image caching works correctly
  - Bundle size analysis
- [ ] **Testing**:
  - Unit tests for cart reducer, auth logic, search logic
  - Component tests for shared components
  - Integration tests for critical flows (add to cart → checkout → order success)
- [ ] **Release prep**:
  - Update app icons and splash screen assets
  - Configure production API endpoints
  - Set up crash reporting (Sentry or similar)
  - Write release notes

### Acceptance Criteria

- All animations match the prototype's CSS animations.
- No crashes on edge cases (empty data, network loss, rapid navigation).
- Accessibility audit passes with no critical issues.
- 60fps scrolling on restaurant listing and search results.
- All unit and component tests pass.
- App builds successfully for both Android and iOS.

---

## Dependency Graph

```
Phase 1 (Foundation)
  └── Phase 2 (Auth)
  └── Phase 3 (Home & Discovery)
        └── Phase 4 (Restaurant & Food Details)
              └── Phase 6 (Cart & Checkout)
                    └── Phase 7 (Orders)
                    └── Phase 9 (Reviews)
        └── Phase 5 (Search)
  └── Phase 8 (Profile & Settings)

Phase 10 (Polish) — depends on all above
```

> Phases 5, 7, 8, and 9 can be developed in parallel once their dependencies are met.
