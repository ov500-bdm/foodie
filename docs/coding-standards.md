# FoodieGo — Coding Standards

---

## TypeScript

- **Strict mode** enabled (`strict: true`).
- Prefer `interface` for object shapes, `type` for unions/intersections.
- No `any` — use `unknown` + type narrowing.
- Types: PascalCase (`Restaurant`, `CartItem`).
- Enums: PascalCase name, UPPER_SNAKE members (`enum OrderStatus { PREPARING, DELIVERED }`).

---

## Components

- Functional components only — no class components.
- One component per file; filename = component name: `RestaurantCard.tsx`.
- Named exports (not default), except for screens.
- Props interface: `<ComponentName>Props`.
- Destructure props in the function signature.
- `StyleSheet.create()` at file bottom — no inline styles.

```tsx
// ✅ Good
interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: (id: number) => void;
}

export const RestaurantCard = ({ restaurant, onPress }: RestaurantCardProps) => {
  return (
    <Pressable style={styles.card} onPress={() => onPress(restaurant.id)}>
      {/* ... */}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: { borderRadius: 16, backgroundColor: '#FFFFFF' },
});
```

---

## File Naming

| Type         | Convention          | Example                   |
| ------------ | ------------------- | ------------------------- |
| Components   | PascalCase          | `RestaurantCard.tsx`      |
| Screens      | PascalCase + Screen | `HomeScreen.tsx`          |
| Hooks        | camelCase, `use`    | `useHomeData.ts`          |
| Services     | camelCase + Service | `homeService.ts`          |
| Types        | camelCase + .types  | `home.types.ts`           |
| Constants    | camelCase           | `apiEndpoints.ts`         |
| Utils        | camelCase           | `formatCurrency.ts`       |
| Tests        | same + `.test`      | `RestaurantCard.test.tsx` |

---

## Imports

Use absolute path aliases:

```
@app/*      → src/app/*
@features/* → src/features/*
@shared/*   → src/shared/*
@assets/*   → src/assets/*
```

Import order (enforced by ESLint):
1. React / React Native
2. Third-party libraries
3. `@app/`, `@shared/`
4. Feature-local (`./`, `../`)

---

## Styling

- All tokens live in `shared/theme/` — import from there.
- Use `Pressable` over `TouchableOpacity`.
- No magic numbers — reference theme tokens.

---

## Do's and Don'ts

### ✅ Do

- Follow the feature-based folder structure
- Write tests for shared components and hooks
- Use `FlatList` for lists > 5 items
- Keep components < 200 lines
- Use barrel exports (`index.ts`) per feature

### ❌ Don't

- Add dependencies without documenting in `tech-stack.md`
- Use `any` type
- Put business logic in components — use hooks/services
- Use inline styles
- Import across features directly
- Skip accessibility labels on interactive elements
