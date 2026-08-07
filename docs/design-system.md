# FoodieGo — Design System

> Tokens extracted from `foodie-UI-FEATURE-FLOW/css/design-system.css`.
> All values must be mirrored in `shared/theme/`.

---

## Color Palette

| Token                | Value                        | Usage                |
| -------------------- | ---------------------------- | -------------------- |
| `color.primary`      | `#FF5A3C`                    | CTA buttons, links   |
| `color.primaryLight` | `#FF7A62`                    | Hover states         |
| `color.primaryDark`  | `#E04A2E`                    | Active states        |
| `color.secondary`    | `#FF8A65`                    | Accents              |
| `color.accent`       | `#FFC107`                    | Ratings, stars       |
| `color.bg`           | `#F8F9FB`                    | Screen background    |
| `color.surface`      | `#FFFFFF`                    | Cards, modals        |
| `color.success`      | `#16A34A`                    | Success states       |
| `color.error`        | `#DC2626`                    | Errors, non-veg      |
| `color.warning`      | `#F59E0B`                    | Warnings             |
| `color.info`         | `#3B82F6`                    | Info states          |
| `color.textPrimary`  | `#1A1A1A`                    | Body text            |
| `color.textSecondary`| `#6B7280`                    | Supporting text      |
| `color.textTertiary` | `#9CA3AF`                    | Placeholder text     |
| `color.border`       | `#E5E7EB`                    | Borders              |
| `color.divider`      | `#F0F0F0`                    | Section dividers     |

---

## Typography

- **Font Family**: Inter (via Google Fonts / bundled asset)

| Style      | Size  | Weight   | Use Case              |
| ---------- | ----- | -------- | --------------------- |
| heading-1  | 32px  | Bold     | Splash title          |
| heading-2  | 24px  | Bold     | Section headings      |
| heading-3  | 20px  | Bold     | Card titles           |
| title-lg   | 18px  | Semibold | Screen titles         |
| title-md   | 16px  | Semibold | Subsection titles     |
| title-sm   | 14px  | Semibold | Labels                |
| body-lg    | 16px  | Regular  | Primary body text     |
| body-md    | 14px  | Regular  | Secondary body text   |
| body-sm    | 12px  | Regular  | Captions, metadata    |
| caption    | 11px  | Regular  | Timestamps, fine print|

---

## Spacing (8pt Grid)

`4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 · 56 · 64 · 80 · 96`

---

## Border Radius

| Token        | Value | Usage              |
| ------------ | ----- | ------------------ |
| `radius.sm`  | 8px   | Chips, small cards |
| `radius.md`  | 12px  | Cards, inputs      |
| `radius.lg`  | 16px  | Large cards        |
| `radius.xl`  | 20px  | Modals, sheets     |
| `radius.2xl` | 24px  | Cover image inset  |
| `radius.full`| 9999  | Avatars, pills     |

---

## Shadows

| Name         | Value                                 | Usage          |
| ------------ | ------------------------------------- | -------------- |
| `shadow.sm`  | `0 2px 4px rgba(0,0,0,0.06)`         | Cards          |
| `shadow.md`  | `0 4px 12px rgba(0,0,0,0.08)`        | Elevated cards |
| `shadow.lg`  | `0 8px 24px rgba(0,0,0,0.10)`        | Modals         |
| `shadow.nav` | `0 -2px 16px rgba(0,0,0,0.06)`       | Bottom nav     |
| `shadow.primary` | `0 4px 16px rgba(255,90,60,0.3)` | Primary CTA    |

---

## Layout Constants

| Token              | Value  |
| ------------------ | ------ |
| `contentPadding`   | 20px   |
| `bottomNavHeight`  | 72px   |
| `topBarHeight`     | 56px   |
| `touchTarget`      | 48px   |

---

## Transitions

| Token              | Value                                    |
| ------------------ | ---------------------------------------- |
| `transition.fast`  | 150ms ease                               |
| `transition.normal`| 250ms ease                               |
| `transition.slow`  | 350ms ease                               |
| `transition.spring`| 350ms cubic-bezier(0.34, 1.56, 0.64, 1) |
