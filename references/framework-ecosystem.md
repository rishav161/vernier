# Frontend Ecosystem & Framework Detection

Before writing UI code, **inspect the project** (`package.json`, `tsconfig.json`, `tailwind.config.*`, `vite.config.*`, `next.config.*`, `angular.json`, `src/`) and preserve its existing conventions.

## Golden Rule: Reuse Before Installing
- **Never** install a new UI, icon, chart, carousel, or animation library if an equivalent is already in `package.json`.
- **Never** force Tailwind CSS onto a CSS Modules / MUI / Ant Design / Vanilla CSS project, or vice versa.
- **Never** mix two icon sets or two competing component primitives in the same codebase unless migrating intentionally.

## Framework Patterns

### React & Next.js (App Router / Pages)
- Respect Server vs. Client Components (`"use client"` only on interactive leaves, not entire pages).
- Preserve TypeScript strictness: explicit prop interfaces, discriminated unions for variants/states, no `any`.
- Use `next/image` and `next/link` in Next.js projects when already configured.

### Vue (3.x Composition API)
- Use `<script setup lang="ts">`, reactive `ref`/`computed`, `defineProps`/`defineEmits`, and scoped styles or the project's CSS setup.
- Follow existing Nuxt conventions (`app.vue`, `components/`, composables) if present.

### Angular
- Respect standalone components vs. NgModules, Angular Signals / RxJS patterns, and existing Angular Material or CSS setup.
- Use `ChangeDetectionStrategy.OnPush` where appropriate and proper `@if` / `@for` control flow in modern Angular.

### Styling Systems
- **Tailwind CSS**: Use project `tailwind.config.*` / `@theme` tokens; keep class lists organized; extract repeated patterns into components rather than copy-pasting 30-class strings.
- **CSS Modules (`*.module.css`)**: Co-locate module stylesheets, use semantic class names, and consume CSS custom properties from `design-tokens.css` or existing theme variables.
- **Vanilla CSS**: Use CSS custom properties, `@layer`, modern Grid/Flexbox, `clamp()`, and logical properties (`margin-inline`, `padding-block`).

## Recognized Libraries & How to Use Them

| Category | Library | Vernier Guidance |
| :--- | :--- | :--- |
| **Primitives / UI** | **shadcn/ui** | Follow existing `components/ui/*` variants (`cva`), keep accessible Radix primitives intact, customize via CSS variables. |
| **Headless A11y** | **Radix UI** | Use for dialogs, popovers, dropdowns, tabs, tooltips—never re-implement focus traps or roving tabindex by hand when Radix is installed. |
| **Design Systems** | **Material UI (MUI)** | Use `sx` / theme overrides and MUI Grid/Stack/DataGrid conventions rather than fighting MUI with raw CSS overrides. |
| **Design Systems** | **Ant Design** | Use `ConfigProvider` tokens, `Form`, `Table`, `Drawer`, and AntD responsive breakpoints cleanly. |
| **Icons** | **Lucide Icons** | Consistent `size` (`16`/`18`/`20`) and `strokeWidth` (`1.75` or `2`); pair icon-only buttons with `aria-label`. |
| **Charts** | **Recharts** | Always wrap in `<ResponsiveContainer width="100%" height={...}>`, style tooltips/axes with theme tokens, handle empty/loading states. |
| **Charts** | **Chart.js** | Set `responsive: true`, `maintainAspectRatio: false` inside a sized wrapper; clean up instances on unmount; provide accessible table/summary fallback. |
| **Carousels** | **Embla Carousel** | Use for smooth touch/drag physics, keyboard arrow support, `aria-roledescription="carousel"`, and dot/arrow controls. |
| **Motion** | **Framer Motion / Motion** | Animate `transform` and `opacity` only; wrap app or complex animations with `MotionConfig reducedMotion="user"`. |

## When No UI Library Is Installed
Build clean, zero-dependency, accessible components using semantic HTML (`<dialog>`, `<details>`, `<button>`, `<nav>`, `<table>`) + CSS custom properties + minimal TypeScript/JS state. Do not pull in heavy dependencies for a single modal or dropdown.
