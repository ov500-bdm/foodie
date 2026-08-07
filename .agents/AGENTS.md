# FoodieGo — Project Guidelines

> **This is the entry point.** All detailed docs live in `docs/`. Read the relevant file before making changes.

---

## Project

| Field        | Value                                          |
| ------------ | ---------------------------------------------- |
| App Name     | FoodieGo                                       |
| Platform     | React Native 0.86 (Android & iOS)              |
| Language     | TypeScript (strict)                             |
| UI Reference | `foodie-UI-FEATURE-FLOW/` — 15-screen prototype |

---

## Documentation Map

| Document | Path | What It Covers |
| -------- | ---- | -------------- |
| **Architecture** | [`docs/architecture.md`](file:///d:/foodie/docs/architecture.md) | Folder structure, feature modules, layer rules, navigation, state management |
| **Coding Standards** | [`docs/coding-standards.md`](file:///d:/foodie/docs/coding-standards.md) | TypeScript rules, component conventions, naming, imports, do's & don'ts |
| **Design System** | [`docs/design-system.md`](file:///d:/foodie/docs/design-system.md) | Colors, typography, spacing, radius, shadows, layout tokens |
| **Tech Stack** | [`docs/tech-stack.md`](file:///d:/foodie/docs/tech-stack.md) | Dependencies, library choices, git workflow, commit conventions |
| **API Contract** | [`docs/api-contract.md`](file:///d:/foodie/docs/api-contract.md) | All endpoints — URL, method, headers, payload, response shapes |
| **Implementation Phases** | [`docs/implementation-phases.md`](file:///d:/foodie/docs/implementation-phases.md) | 10-phase dev plan with deliverables, acceptance criteria, UI references |

---

## Key Rules (Quick Reference)

1. **Feature-based structure** — one folder per domain in `src/features/`.
2. **No cross-feature imports** — use `shared/` modules or navigation params.
3. **No `any`** — use `unknown` + type narrowing.
4. **No inline styles** — use `StyleSheet.create()` + theme tokens.
5. **No new deps** without documenting in `docs/tech-stack.md`.
6. **Tests required** — 80% coverage for `shared/`, 60% for features.
7. **Accessibility** — all interactive elements need `accessibilityLabel`.
8. **FlatList** for any list > 5 items.
9. **Components < 200 lines** — extract when they grow.
10. **Conventional Commits** — `feat|fix|refactor|docs(scope): message`.
