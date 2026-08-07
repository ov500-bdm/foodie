# FoodieGo — Tech Stack & Dependencies

---

## Core

| Concern          | Library / Version            |
| ---------------- | ---------------------------- |
| Framework        | React Native 0.86.x          |
| Language         | TypeScript 5.8+              |
| React            | 19.2.x                       |
| Node             | >= 22.11.0                    |

---

## Libraries

| Concern              | Library                                 | Notes                           |
| -------------------- | --------------------------------------- | ------------------------------- |
| Navigation           | React Navigation v7                     | Native stack + Bottom tabs      |
| State (server)       | TanStack Query (React Query) v5         | All API data                    |
| State (client)       | React Context + `useReducer`            | Cart, auth, theme               |
| Storage              | MMKV                                    | Encrypted local storage         |
| HTTP Client          | Axios                                   | With interceptors               |
| Forms                | React Hook Form + Zod                   | Validation                      |
| Animations           | React Native Reanimated v3              | All animations                  |
| Icons                | react-native-vector-icons (Feather set) | Matches prototype SVGs          |
| Images               | react-native-fast-image                 | Cached image loading            |
| Safe Area            | react-native-safe-area-context          | Already installed               |

---

## Dev & Testing

| Concern     | Library                          |
| ----------- | -------------------------------- |
| Testing     | Jest + React Native Testing Lib  |
| Linting     | ESLint (`@react-native` config)  |
| Formatting  | Prettier                         |
| Bundler     | Metro                            |

---

## Rules

- **Do NOT add libraries** without documenting the reason in this file first.
- Prefer well-maintained, community-standard packages.
- Check bundle size impact before adding a new dependency.

---

## Git Workflow

| Branch             | Purpose                    |
| ------------------ | -------------------------- |
| `main`             | Production-ready code      |
| `develop`          | Integration branch         |
| `feature/<name>`   | New features               |
| `fix/<name>`       | Bug fixes                  |
| `refactor/<name>`  | Code improvements          |

### Commit Messages (Conventional Commits)

```
feat(cart): add quantity stepper component
fix(auth): handle OTP timeout edge case
refactor(home): extract banner carousel into shared component
docs: update architecture with new state management rules
```
