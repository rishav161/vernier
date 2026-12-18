# Full Application Transformation Workflow (Mode D)

Use this workflow **only** when the user explicitly asks to audit, modernize, or redesign an entire application.

## Core Rule
Apply consistent design standards across the whole app **without breaking existing business logic, routes, state management, or API integrations**.

## Phase 1: Full-Application Audit
Inspect the project end-to-end and document:
1. **Stack & Dependencies**: Framework, router, state management, UI/icon/chart libraries, styling system.
2. **Design Inconsistencies**: Competing spacing scales, mismatched radii, inconsistent button/input heights, raw hex colors bypassing tokens, mixed icon sets.
3. **Usability & Workflow Gaps**: Missing loading/empty/error states, dead buttons, unclear primary actions, poor form validation feedback.
4. **Responsiveness Problems**: Desktop-shrunk tables, overflowing grids, cramped mobile navbars, `< 44px` touch targets.
5. **Accessibility Gaps**: Missing labels, low contrast, broken modal focus traps, missing keyboard navigation.

## Phase 2: Phased Improvement Plan
Present a clear, ordered plan before bulk edits:
- **Phase 1 — Foundation**: Unify design tokens (`design-tokens.css` / Tailwind `@theme`), typography scale, spacing, and semantic colors.
- **Phase 2 — App Shell & Navigation**: Standardize header, sidebar/drawer, breadcrumbs, and mobile navigation adaptation.
- **Phase 3 — Shared Primitives**: Align buttons, inputs, tables, cards, modals, and toasts to consistent heights, states, and ARIA patterns.
- **Phase 4 — Page-by-Page Rollout**: Upgrade each route/module systematically while preserving route paths and data contracts.
- **Phase 5 — Cross-Viewport QA**: Run browser checks across `375px`, `768px`, and `1280px+` on every primary flow.

## Phase 3: Execution & Verification Guardrails
- Keep commits/changes modular so each phase can be verified cleanly.
- Never replace an existing application view with a marketing landing page.
- Verify build/type-check and live browser rendering after each major phase; report only checks actually executed.
