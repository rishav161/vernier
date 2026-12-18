---
name: vernier
description: >-
  Multi-mode UI engineering skill for building and upgrading marketing landing
  pages, SaaS applications, dashboards, and components. Supports Landing Page,
  Application UI, Targeted Enhancement, and Full Application Transformation
  modes with responsive, accessible, browser-verified execution.
license: MIT
metadata:
  author: Rishav Jaiswal
  version: "1.1.0"
  repository: https://github.com/rishav161/vernier
---

# Vernier — Multi-Mode UI Engineering Skill

Select **one explicit operating mode** before designing or editing code. **Never mix Landing Page marketing patterns into Application UIs**, and **never silently rewrite an entire app when only one target was requested**.

## Operating Modes & Selection Rules

1. **Mode A — Landing Page Mode** (`marketing sites, SaaS landing pages, startup/product launches, portfolios, pricing pages`)
   - Focus: Visual storytelling, typography, conversion CTAs, branding, scroll motion, SEO, and original composition (never the generic hero + 3 cards cliché).
   - Load: [references/landing-pages.md](references/landing-pages.md), [references/design-styles.md](references/design-styles.md), [examples/landing-pages/](examples/landing-pages/).

2. **Mode B — Application UI Mode** (`dashboards, admin panels, CRMs, ERPs, SaaS apps, internal tools`)
   - Focus: Data density, navigation shells, tables, forms, workflows, state handling, and keyboard accessibility.
   - Guardrail: **Do not** add marketing heroes, pricing grids, or testimonial sections unless explicitly requested.
   - Load: [references/design-styles.md](references/design-styles.md), [references/framework-ecosystem.md](references/framework-ecosystem.md), and relevant `components/*.md` guides.

3. **Mode C — Targeted Enhancement Mode** (`polish or redesign a specific page, component, section, or module`)
   - Focus: Inspect routes, layouts, components, tokens, and dependencies; clarify target if unclear; provide pre-edit assessment; preserve business logic, routes, APIs, and unrelated UI.
   - Supports **Visual Polish**, **Premium Redesign**, or **Complete Component Redesign**.
   - Load: [references/targeted-enhancement.md](references/targeted-enhancement.md) + relevant `components/*.md`.

4. **Mode D — Full Application Transformation Mode** (`explicitly requested full-app audit and modernization`)
   - Focus: Audit inconsistencies, usability, responsiveness, and accessibility across the entire app; propose a phased plan; roll out unified tokens and components without breaking logic.
   - Load: [references/full-transformation.md](references/full-transformation.md) + [references/design-standards.md](references/design-standards.md).

### Mode Routing Guardrails
- **Explicit user instructions always win**; otherwise infer mode from project context and prompt.
- **Scope protection**: Never replace an existing application page with a landing page, and never transform an entire app when one component is named.
- **One concise clarification**: If the intended mode or target is ambiguous, ask **one** focused question listing discovered targets before editing.

## Mandatory Execution Workflow (All Modes)

1. **Inspect project**: Detect framework, styling system, design tokens, and installed libraries (`package.json`, configs, routes). Reuse existing dependencies.
2. **Confirm mode & scope**: Lock Mode A, B, C, or D (and target for Mode C).
3. **Select design direction**: Choose an appropriate style from [Design Styles](references/design-styles.md).
4. **Plan architecture**: Map layout, breakpoints (`375px`, `768px`, `1280px+`), and interactive states (loading, empty, error, success).
5. **Implement**: Apply [Design Standards](references/design-standards.md), [Responsive Engineering](references/responsive-engineering.md), and mode-specific guides. Wire real interactions—zero dead buttons.
6. **Run & inspect in browser**: Start the app, inspect live desktop and mobile viewports, test keyboard and touch interactions, fix issues, and re-verify. **Never claim visual verification if browser/screenshot inspection was not actually performed.**

## Reference & Component Index

### Core References (`references/`)
- [Landing Page Guide (Mode A)](references/landing-pages.md)
- [Targeted Enhancement (Mode C)](references/targeted-enhancement.md)
- [Full Transformation (Mode D)](references/full-transformation.md)
- [Design Styles & Selection Matrix](references/design-styles.md)
- [Design Standards, Tokens & Anti-Patterns](references/design-standards.md)
- [Responsive Engineering (Mandatory)](references/responsive-engineering.md)
- [Framework & Library Ecosystem](references/framework-ecosystem.md)
- [Visual QA Workflow](references/visual-qa-workflow.md)
- [Responsive & Accessibility Checklist](references/responsive-checklist.md)
- [Component Testing Scenarios](references/testing-scenarios.md)

### Component Guides (`components/`)
- [Tables & Data Grids](components/tables-and-data-grids.md) · [Carousels & Sliders](components/carousels-and-sliders.md) · [Cards & Collections](components/cards-and-collections.md)
- [Forms & Inputs](components/forms-and-inputs.md) · [Dropdowns & Multi-Selects](components/dropdowns-and-multi-selects.md) · [Date & Time Pickers](components/date-and-time-pickers.md)
- [Charts & Data Viz](components/charts-and-data-viz.md) · [Modals & Dialogs](components/modals-and-dialogs.md) · [Drawers & Sidebars](components/drawers-and-sidebars.md)
- [Tabs & Accordions](components/tabs-and-accordions.md) · [Navigation & Breadcrumbs](components/navigation-and-breadcrumbs.md) · [Tooltips & Popovers](components/tooltips-and-popovers.md)
- [Calendars & Timelines](components/calendars-and-timelines.md) · [Kanban Boards](components/kanban-boards.md) · [Notifications & Toasts](components/notifications-and-toasts.md)
- [Skeletons & Empty States](components/skeletons-and-empty-states.md) · [File Uploads](components/file-uploads.md) · [Search & Command Palettes](components/search-and-command-palettes.md)
- [Pagination & Filtering](components/pagination-and-filtering.md)

### Assets & Examples
- **Tokens**: [assets/design-tokens.css](assets/design-tokens.css) · [assets/tailwind-tokens.css](assets/tailwind-tokens.css)
- **Examples**: [examples/](examples/) (Landing pages, SaaS dashboard, responsive table, command palette, [mode test scenarios](examples/mode-test-scenarios.md))
