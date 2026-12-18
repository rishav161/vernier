# Drawers & Sidebars

## Design & Anatomy
- **Desktop Sidebar**: Persistent left rail (`240px–264px` expanded, `64px–72px` collapsed icon-only), clear active item highlight, grouped section labels, and user/workspace footer.
- **Slide-over Drawer**: Edge-anchored panel (`left`, `right`, or `bottom`) with header, close button, scrollable body, and optional sticky footer.

## Implementation Pattern
- Use CSS Grid (`grid-template-columns: auto 1fr`) for persistent desktop app shells so main content resizes fluidly without overlapping.
- For mobile drawers, render in a portal/top-layer with backdrop scrim and smooth `transform: translateX(...)` GPU-composited transition.

## Interaction & Keyboard Model
- Desktop sidebar collapse toggle persists preference (e.g., `localStorage`) and shows tooltips on icons when collapsed.
- Mobile drawer opens from hamburger trigger, closes on backdrop click, `Escape`, or route navigation.
- **Keyboard**: Trap focus inside temporary overlay drawers; do **not** trap focus inside persistent desktop sidebars.

## Accessibility (WCAG & ARIA)
- Persistent sidebar navigation: `<aside aria-label="Sidebar">` wrapping `<nav aria-label="Primary">`.
- Overlay drawer: `role="dialog"`, `aria-modal="true"`, `aria-label="Navigation menu"`.
- Mark active route with `aria-current="page"`.

## Responsive Behavior
- **Desktop (`>= 1024px`)**: Persistent sidebar (collapsible).
- **Tablet / Mobile (`< 1024px`)**: Automatically convert persistent sidebar into a **hidden slide-over drawer** triggered from the top header bar. Never squeeze a `240px` sidebar next to a `375px` main pane.

## Edge Cases
- **Long nav lists**: Scrollable nav region inside `100dvh` height while keeping brand header and user profile footer pinned.
- **Nested sub-menus**: Indent clearly and persist expanded state for the active section.
- **Route change on mobile**: Auto-close the mobile drawer when a link is clicked.
