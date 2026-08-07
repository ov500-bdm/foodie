# FoodieGo — Architecture

> Feature-based architecture with Container/Presenter pattern.

---

## Folder Structure

```
src/
├── app/                    # App-level setup
│   ├── App.tsx             # Root component (providers, navigation)
│   ├── navigation/         # Stack & Tab navigators
│   └── providers/          # Global context providers
│
├── features/               # Feature modules (one per domain)
│   ├── auth/               # Login, OTP verification
│   ├── home/               # Home screen, banners, categories
│   ├── restaurant/         # Listing, detail, menu
│   ├── food/               # Food detail, customization
│   ├── search/             # Search, recent, trending
│   ├── cart/               # Cart management
│   ├── checkout/           # Checkout & payment
│   ├── orders/             # Order history, tracking
│   ├── wishlist/           # Saved restaurants & dishes
│   ├── profile/            # User profile & settings
│   ├── notifications/      # Notification center
│   └── reviews/            # Write & view reviews
│
├── shared/                 # Cross-feature reusable code
│   ├── components/         # Shared UI components
│   ├── hooks/              # Shared custom hooks
│   ├── services/           # API client, storage, analytics
│   ├── utils/              # Pure utility functions
│   ├── constants/          # App-wide constants & enums
│   ├── types/              # Shared TypeScript types
│   └── theme/              # Design tokens, colors, typography
│
└── assets/                 # Images, icons, fonts
```

---

## Feature Module Structure

Each feature folder follows this internal layout:

```
features/home/
├── screens/                # Screen components (Container)
│   └── HomeScreen.tsx
├── components/             # Feature-specific UI (Presenter)
│   ├── PromoBanner.tsx
│   ├── CategoryGrid.tsx
│   └── RestaurantCard.tsx
├── hooks/                  # Feature-specific hooks
│   └── useHomeData.ts
├── services/               # Feature-specific API calls
│   └── homeService.ts
├── types/                  # Feature-specific types
│   └── home.types.ts
└── index.ts                # Public exports (barrel file)
```

---

## Layer Rules

| Layer          | Can Import From                              | Cannot Import From        |
| -------------- | -------------------------------------------- | ------------------------- |
| `screens/`     | `components/`, `hooks/`, `services/`, `shared/` | Other features directly   |
| `components/`  | `shared/components`, `shared/theme`          | `screens/`, `services/`   |
| `hooks/`       | `services/`, `shared/`                       | `screens/`, `components/` |
| `services/`    | `shared/services`, `shared/types`            | Everything else           |
| `shared/`      | Other `shared/` modules only                 | Any `features/`           |

> Features must never import from other features directly. Use shared modules or navigation params.

---

## Navigation Structure

```
RootStack (Native Stack)
├── SplashScreen
├── AuthStack (Native Stack)
│   ├── LoginScreen
│   └── OTPScreen
├── MainTabs (Bottom Tab Navigator)
│   ├── HomeTab
│   │   ├── HomeScreen
│   │   ├── RestaurantListingScreen
│   │   ├── RestaurantDetailsScreen
│   │   └── FoodDetailsScreen
│   ├── SearchTab
│   │   └── SearchScreen
│   ├── CartTab
│   │   ├── CartScreen
│   │   └── CheckoutScreen
│   ├── OrdersTab
│   │   └── OrdersScreen
│   └── ProfileTab
│       ├── ProfileScreen
│       ├── WishlistScreen
│       └── NotificationsScreen
├── OrderSuccessScreen (Modal)
└── ReviewScreen (Modal)
```

---

## State Management

| Data Type          | Solution          | Reason                                |
| ------------------ | ----------------- | ------------------------------------- |
| Server data        | TanStack Query    | Caching, refetching, loading states   |
| Cart               | Context + Reducer | Complex local state, shared across screens |
| Auth               | Context           | User session, token management        |
| Theme / Prefs      | Context + MMKV    | Persisted user preferences            |
| Form state         | React Hook Form   | Per-screen, ephemeral                 |
| Navigation state   | React Navigation  | Built-in                              |

> **3-Layer Rule**: Query → Context → useState. Never reach for a higher level when a lower one suffices.
