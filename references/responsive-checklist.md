# Comprehensive Responsive & Accessibility Checklist

Run through this checklist before finalizing any UI implementation.

## Layout & Overflow
- [ ] Zero unintended horizontal scrollbar (`scrollWidth <= innerWidth`) at `320px`, `375px`, `768px`, `1024px`, and `1280px+`.
- [ ] Content constrained with sensible `max-width` on ultra-wide screens (`1440px+`).
- [ ] Flex and grid children that truncate text have `min-width: 0`.
- [ ] Full-screen sheets/drawers use `100dvh` (not `100vh`) and respect safe-area insets.

## Typography & Spacing
- [ ] Consistent spacing scale (`4px`/`8px` increments) across sections, cards, and form fields.
- [ ] Headings scale smoothly (`clamp()` or responsive utilities) without overflowing narrow screens.
- [ ] Body font size is `>= 16px` on mobile inputs to prevent iOS Safari auto-zoom.
- [ ] Numbers in tables, KPIs, and timers use `font-variant-numeric: tabular-nums`.

## Navigation & Components
- [ ] Mobile navigation collapses cleanly into a drawer, sheet, or bottom bar—never a cramped wrapping link list.
- [ ] Wide tables adapt via card view, priority columns, or contained horizontal scroll with sticky column.
- [ ] Modals/dialogs fit within mobile viewports with scrollable body and sticky footer actions.
- [ ] Charts resize cleanly (`ResponsiveContainer` or `ResizeObserver`) and remain legible on `375px` width.

## Touch & Interaction
- [ ] All clickable targets on mobile are at least `44x44px` with `>= 8px` spacing between neighbors.
- [ ] No critical functionality is hidden exclusively behind `:hover`.
- [ ] Every visible button, link, tab, filter, and search input is wired and functional.

## Accessibility & States
- [ ] Text contrast `>= 4.5:1` (normal) and `>= 3:1` (large/UI controls) in both light and dark modes.
- [ ] Full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrow keys where expected).
- [ ] Visible `:focus-visible` ring on every interactive element.
- [ ] Focus trapped inside open modals/drawers and restored to the trigger on close.
- [ ] Loading, empty, error, and success states implemented and visually verified.
- [ ] `prefers-reduced-motion: reduce` respected for animations and transitions.
