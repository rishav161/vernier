# Navigation & Breadcrumbs

## Design & Anatomy
- **Top Navbar**: Brand logo left, primary links center/left (`<= 6` top-level items), utility actions right (search, theme, avatar/CTA). Sticky top with subtle bottom border.
- **Breadcrumbs**: Compact horizontal trail (`Home / Projects / Vernier`), muted separator (`/` or chevron), current page rendered as plain medium-weight text (not a muted link).

## Implementation Pattern
- Wrap primary nav in `<header><nav aria-label="Main navigation">...</nav></header>` with semantic `<ul>`/`<li>`/`<a>`.
- Wrap breadcrumbs in `<nav aria-label="Breadcrumb"><ol>...</ol></nav>`.
- Highlight the active page link visually and semantically (`aria-current="page"`).

## Interaction & Keyboard Model
- Include a `"Skip to main content"` link as the first focusable element on the page (visible on `:focus`).
- Dropdown nav menus open on click (and optionally hover with `150ms` intent delay), close on `Escape` or outside click.
- **Keyboard**: `Tab` moves cleanly through links; `Enter` activates.

## Accessibility (WCAG & ARIA)
- `aria-current="page"` on the active nav link and the final breadcrumb item.
- Mobile menu button: `aria-expanded="true|false"`, `aria-controls="mobile-nav"`, `aria-label="Toggle navigation menu"`.
- Breadcrumb separators (`/` or SVG chevrons) must have `aria-hidden="true"`.

## Responsive Behavior
- **Desktop (`>= 768px` / `1024px`)**: Horizontal top bar with visible links and full breadcrumb trail.
- **Mobile (`< 768px`)**: Collapse links into a drawer/sheet; keep brand + primary CTA + menu button (`44x44px`) in a clean `56px–64px` header.
- **Mobile Breadcrumbs**: Truncate middle items (`Home / ... / Current`) or show a single `"← Back to Parent"` link on narrow screens.

## Edge Cases
- **Long breadcrumbs**: Apply `max-width` + `truncate` on middle segments so the current page title stays readable.
- **Scroll under sticky header**: Add `scroll-margin-top: 80px` on anchor-linked headings so sticky headers don't cover them.
