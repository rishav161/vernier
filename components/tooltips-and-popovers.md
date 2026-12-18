# Tooltips & Popovers

## Design & Anatomy
- **Tooltip**: Short, plain-text label (`<= 80` chars) on high-contrast dark surface (`#18181B` with `#FAFAFA` text), small padding (`6px 10px`), optional `4px` arrow.
- **Popover**: Interactive floating surface (`240px–360px` wide) containing rich controls (filters, user profile card, color picker, share link), `1px` border, `shadow-md`.

## Implementation Pattern
- **Tooltips are for supplemental labels only** (never put links, buttons, or critical error messages inside a tooltip—use a **Popover** for interactive content).
- Use **Radix Tooltip / Popover** or Floating UI if installed; otherwise position with collision detection (flip top/bottom/left/right when near viewport edges).
- Add a brief open delay (`300ms`) on hover tooltips so moving the cursor across a toolbar doesn't flicker.

## Interaction & Keyboard Model
- **Tooltip**: Opens on `:hover` and `:focus-visible`; closes on `Escape` or pointer leave.
- **Popover**: Opens on **click** (never hover-only); closes on `Escape`, outside click, or close button; restores focus to trigger on `Escape`.

## Accessibility (WCAG & ARIA)
- **Tooltip**: `role="tooltip"` linked via `aria-describedby="tooltip-id"` on the trigger button.
- **Popover**: Trigger has `aria-expanded` and `aria-controls="popover-id"`; popover uses `role="dialog"` (when interactive) or region.

## Responsive Behavior
- **Touch devices (`hover: none`)**: Hover tooltips don't work on touch! Never hide essential information inside a hover-only tooltip—render visible helper text or an `(i)` info popover button on mobile.
- Constrain popover width to `min(340px, calc(100vw - 24px))` so it never clips off-screen on `375px` viewports.

## Edge Cases
- **Scroll containers / overflow: hidden**: Portal tooltips and popovers to `document.body` so parent `overflow: hidden` cards don't clip them.
- **Disabled buttons**: Native `disabled` buttons don't fire pointer events—wrap or use `aria-disabled="true"` if a tooltip explaining why it's disabled is needed.
