---
name: vernier
description: >-
  Precision UI engineering skill for building modern, responsive, accessible,
  production-grade user interfaces. Use when designing or implementing web
  components, dashboards, landing pages, forms, tables, modals, navigation,
  charts, or design systems, or when auditing and fixing responsive layout and
  visual quality issues.
license: MIT
metadata:
  author: Rishav Jaiswal
  version: "1.0.0"
  repository: https://github.com/rishav161/vernier
---

# Vernier — AI UI Engineering Skill

Build visually exceptional, responsive, accessible, and functional user interfaces without generic AI boilerplate.

## Mandatory Execution Workflow

Follow these 10 steps in order for every UI task:

1. **Inspect the project**: Read `package.json`, styling config (`tailwind.config.*`, CSS files), and existing components to detect framework, styling system, icon set, and installed UI libraries. Never install redundant libraries when existing ones fit.
2. **Understand requirements**: Clarify target users, core workflows, data density, and interactive states (loading, empty, error, success).
3. **Select design direction**: Choose an appropriate visual style from [Design Styles](references/design-styles.md) based on product domain—never force one style onto every project.
4. **Plan component architecture**: Map layout regions, breakpoints, state ownership, and reusable primitives before writing code.
5. **Implement the interface**: Apply [Design Standards](references/design-standards.md), [Responsive Engineering](references/responsive-engineering.md), and the relevant guides in `components/`. Wire real interactions, keyboard support, and ARIA attributes—no dead buttons or fake mockups.
6. **Run the application**: Start the dev server or preview build.
7. **Inspect in a browser**: Use available browser/DevTools tools to render the live UI.
8. **Test desktop and mobile viewports**: Verify at minimum mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) widths, checking for overflow, touch targets, and layout adaptation.
9. **Identify visual and functional issues**: Check contrast, alignment, truncation, keyboard navigation, and interactive states.
10. **Fix and re-verify**: Resolve every issue and inspect again. **Never claim visual verification if browser or screenshot inspection was not actually performed.**

## Progressive Disclosure Map

Load only the references and component guides relevant to the current task:

### Core References (`references/`)
- **Visual Styles & Selection Matrix**: [references/design-styles.md](references/design-styles.md)
- **Design Standards, Tokens & Anti-Patterns**: [references/design-standards.md](references/design-standards.md)
- **Responsive Engineering (Mandatory)**: [references/responsive-engineering.md](references/responsive-engineering.md)
- **Framework & Library Ecosystem**: [references/framework-ecosystem.md](references/framework-ecosystem.md)
- **Visual QA Workflow**: [references/visual-qa-workflow.md](references/visual-qa-workflow.md)
- **Responsive & Accessibility Checklist**: [references/responsive-checklist.md](references/responsive-checklist.md)
- **Component Testing Scenarios**: [references/testing-scenarios.md](references/testing-scenarios.md)

### Component Guides (`components/`)
- [Tables & Data Grids](components/tables-and-data-grids.md)
- [Carousels & Sliders](components/carousels-and-sliders.md)
- [Cards & Collections](components/cards-and-collections.md)
- [Forms & Inputs](components/forms-and-inputs.md)
- [Dropdowns & Multi-Selects](components/dropdowns-and-multi-selects.md)
- [Date & Time Pickers](components/date-and-time-pickers.md)
- [Charts & Data Visualization](components/charts-and-data-viz.md)
- [Modals & Dialogs](components/modals-and-dialogs.md)
- [Drawers & Sidebars](components/drawers-and-sidebars.md)
- [Tabs & Accordions](components/tabs-and-accordions.md)
- [Navigation & Breadcrumbs](components/navigation-and-breadcrumbs.md)
- [Tooltips & Popovers](components/tooltips-and-popovers.md)
- [Calendars & Timelines](components/calendars-and-timelines.md)
- [Kanban Boards](components/kanban-boards.md)
- [Notifications & Toasts](components/notifications-and-toasts.md)
- [Skeletons & Empty States](components/skeletons-and-empty-states.md)
- [File Uploads](components/file-uploads.md)
- [Search & Command Palettes](components/search-and-command-palettes.md)
- [Pagination & Filtering](components/pagination-and-filtering.md)

### Starter Assets & Examples
- **CSS Design Tokens**: [assets/design-tokens.css](assets/design-tokens.css)
- **Tailwind Token Bridge**: [assets/tailwind-tokens.css](assets/tailwind-tokens.css)
- **Examples**: [examples/](examples/) (SaaS dashboard, landing page, responsive table, command palette, style walkthrough)

## Non-Negotiable Guardrails

- **Mobile-first adaptation**: Never shrink a desktop layout to fit mobile; adapt navigation, grids, tables, and dialogs intentionally.
- **Framework fidelity**: Match the project's existing stack (React, Next.js, Vue, Angular, Tailwind, CSS Modules, Vanilla CSS) and conventions.
- **Zero fake UI**: Every visible control must either work or be explicitly omitted.
- **Verified QA only**: Report only checks, builds, and browser inspections actually executed.
