# Responsive Engineering Guide

Responsive behavior is **mandatory** for every interface. **Never simply shrink a desktop UI to fit a mobile screen**—intentionally adapt layout, navigation, density, and interaction patterns.

## 1. Mobile-First Breakpoints
Design base styles for narrow mobile viewports (`320px–479px`) first, then progressively enhance:
- `sm`: `640px` (large phones / small tablets)
- `md`: `768px` (tablets portrait)
- `lg`: `1024px` (tablets landscape / small laptops)
- `xl`: `1280px` (desktops)
- `2xl`: `1536px` (wide monitors)

Always constrain ultra-wide layouts with a max container width (`1200px–1440px`) or intentional full-bleed fluid grids so lines of text and table columns don't stretch unreadably.

## 2. Responsive Typography
- Use `clamp()` for headings and display text so they scale smoothly without abrupt jumps:
  - Example: `font-size: clamp(1.75rem, 1.3rem + 1.8vw, 3rem);`
- Keep body copy at `16px` (`1rem`) minimum on mobile to prevent browser auto-zoom on input focus (especially iOS Safari).

## 3. Adaptive Grids
- Prefer intrinsic CSS Grid patterns over brittle fixed column counts:
  - `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));`
- Explicitly verify 1-column mobile -> 2-column tablet -> 3/4-column desktop transitions.
- Never let grid items overflow horizontally (`min-w-0` on flex/grid children when using `truncate` or `overflow-x-auto`).

## 4. Responsive Tables
Wide multi-column tables **must not** cause page-level horizontal scroll on mobile. Choose one of three intentional patterns:
1. **Card/Stacked Transformation** (`< 768px`): Each row becomes a clean card with key-value pairs and primary action at top-right.
2. **Priority Columns + Expandable Row**: Keep 2–3 essential columns visible on mobile; tuck secondary metadata into an expandable detail row.
3. **Contained Horizontal Scroll**: Wrap only the `<table>` in `overflow-x: auto` with a sticky first identifier column and subtle scroll shadow cues.

## 5. Navigation Adaptation
- **Desktop**: Persistent top bar or collapsible sidebar (`240px–260px`).
- **Mobile (`< 768px` / `< 1024px`)**:
  - Top bar with brand + primary action + hamburger trigger opening an accessible **slide-over drawer** (or **bottom tab bar** for 3–5 top-level app views).
  - Never crowd 6+ desktop nav links into a wrapping multi-line mobile header.

## 6. Touch, Swipe & Device-Specific Patterns
- **Touch targets**: Minimum `44x44px` hit area on mobile (use padding/pseudo-elements if the visual icon is smaller).
- **Spacing between targets**: At least `8px` gap between adjacent clickable controls to prevent mis-taps.
- **Hover vs. Touch**: Never hide critical actions behind `:hover` alone; on touch devices (`@media (hover: none)`), make actions visible or accessible via a clear `More` menu.
- **Swipe & Gestures**: Support touch swipe on carousels and mobile drawers, while always keeping visible prev/next or close buttons for accessibility.

## 7. Overflow & Viewport Hygiene
- Zero unintended horizontal page scroll (`document.documentElement.scrollWidth <= window.innerWidth`) at `375px`, `768px`, and `1280px`.
- Use `100dvh` (dynamic viewport height) instead of `100vh` for full-height mobile drawers, sheets, and hero sections so mobile browser address bars don't clip content.
- Respect `env(safe-area-inset-bottom)` on fixed bottom bars and mobile sheets.

## 8. Mobile-Friendly Forms
- Stack form fields vertically (`1 column`) on mobile; use multi-column rows only on `md+` when fields are logically paired (e.g., City / State / Zip).
- Set `inputmode` (`numeric`, `email`, `tel`, `decimal`, `search`) and `autocomplete` attributes to trigger the right mobile keyboard.
- Place labels **above** inputs (never rely solely on placeholder text).
- Keep primary submit buttons full-width or thumb-reachable on mobile.
