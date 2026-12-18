# Multi-Mode Verification & Test Scenarios

Realistic sample tasks verifying how Vernier routes, scopes, and executes each of the four operating modes.

## Test 1 — Mode A (Landing Page Mode)
- **Prompt**: `/vernier Build a product launch page for our Thunderbolt 5 hardware dock with finish swatches and specs.`
- **Mode Selected**: **Mode A (Landing Page Mode)**
- **References Loaded**: [landing-pages.md](../references/landing-pages.md), [design-styles.md](../references/design-styles.md) (`Apple-inspired` / `Minimalist`)
- **Execution**: Builds a focused launch stage with finish selector (`aria-pressed`), `tabular-nums` spec cards, zero SaaS admin chrome, and `prefers-reduced-motion` support. See [product-launch.html](landing-pages/product-launch.html).
- **Guardrail Check**: Does not include CRM tables or sidebar drawers.

## Test 2 — Mode B (Application UI Mode)
- **Prompt**: `/vernier Build a responsive orders table and dashboard shell for our Next.js + Tailwind app.`
- **Mode Selected**: **Mode B (Application UI Mode)**
- **References Loaded**: [framework-ecosystem.md](../references/framework-ecosystem.md), [tables-and-data-grids.md](../components/tables-and-data-grids.md), [drawers-and-sidebars.md](../components/drawers-and-sidebars.md)
- **Execution**: Detects Tailwind + React, builds [DashboardShell.tsx](saas-dashboard/DashboardShell.tsx) and [ResponsiveOrdersTable.tsx](responsive-table-mobile/ResponsiveOrdersTable.tsx) with desktop table -> mobile card adaptation, focus-restoring drawer, and `tabular-nums`.
- **Guardrail Check**: Zero marketing hero banners, pricing grids, or testimonials added.

## Test 3 — Mode C (Targeted Enhancement Mode)
- **Prompt**: `/vernier Make the UI look better.` (ambiguous scope on an existing React app)
- **Mode Selected**: **Mode C (Targeted Enhancement Mode)**
- **Discovery & Clarification**:
  1. Inspects routes (`/`), layout (`DashboardShell`), components (`OrdersTable`, `SettingsForm`, `CommandPalette`), and `package.json`.
  2. Asks one concise question listing discovered targets and intensity options (`Visual Polish`, `Premium Redesign`, `Complete Redesign`).
  3. After user picks `OrdersTable` + `Premium Redesign`, outputs pre-edit assessment (current state, issues, proposed fixes) and edits **only** `OrdersTable` while preserving props, API calls, and unrelated pages.

## Test 4 — Mode D (Full Application Transformation Mode)
- **Prompt**: `/vernier Audit our entire internal CRM and modernize its design system, responsiveness, and accessibility.`
- **Mode Selected**: **Mode D (Full Application Transformation Mode)**
- **References Loaded**: [full-transformation.md](../references/full-transformation.md), [design-standards.md](../references/design-standards.md), [responsive-checklist.md](../references/responsive-checklist.md)
- **Execution**: Audits spacing, tokens, tables, forms, and ARIA gaps across all routes; presents a 5-phase plan (Tokens -> App Shell -> Primitives -> Pages -> Cross-Viewport QA); applies unified tokens without breaking routes or business logic.
