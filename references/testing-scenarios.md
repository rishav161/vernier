# Component Testing Scenarios

Use these scenarios to verify functional behavior, edge cases, and responsiveness across component types.

## 1. Tables & Data Grids
- **Functional**: Sort ascending/descending, toggle row selection, run bulk action, filter by search query, change page size.
- **Responsive**: Verify `375px` layout switches to card/stacked rows or contained scroll without breaking page width.
- **Edge Cases**: 0 rows (empty state with "Clear filters"), 100+ character cell values (truncation + tooltip or wrap), API error state with retry.

## 2. Forms, Inputs & Validation
- **Functional**: Submit empty required fields -> inline error messages linked via `aria-describedby`; fix errors -> error clears; submit valid form -> loading spinner -> success state.
- **Responsive**: Single-column stack on `375px`, multi-column groups on `768px+`, mobile keyboard triggers (`inputmode="email"` / `"numeric"`).
- **Edge Cases**: Double-submit prevention while pending, paste long strings, server-side validation error mapping.

## 3. Modals, Drawers & Overlays
- **Functional**: Click trigger -> opens; `Tab` cycles only inside overlay; `Escape` or backdrop click closes; focus returns to trigger button.
- **Responsive**: Dialog width fits `375px` with safe margins; tall content scrolls inside dialog body while header/footer stay pinned.
- **Edge Cases**: Nested confirmation dialog, background scroll locked while open.

## 4. Dropdowns, Multi-Selects & Command Palettes
- **Functional**: Open with click or `Enter`/`ArrowDown`, navigate options with `ArrowUp`/`ArrowDown`, filter by typing, select/deselect chips in multi-select, close on `Escape` or outside click.
- **Responsive**: Popover flips/repositions when near viewport bottom or right edge; uses full-width or bottom sheet on mobile if list is long.
- **Edge Cases**: "No results found" state, 50+ options (scrollable list with `max-height`), keyboard-only selection.

## 5. Carousels & Sliders
- **Functional**: Click Next/Prev buttons, click dot indicators, swipe on touch, press Left/Right arrow keys when focused.
- **Responsive**: 1 slide visible on mobile, 2 on tablet, 3–4 on desktop; zero clipped cards.
- **Edge Cases**: First/last slide boundary behavior (disabled button or loop), variable image aspect ratios.

## 6. Charts & Data Visualization
- **Functional**: Hover/tap data points shows accurate tooltip; legend toggle updates visible series; timeframe filter updates chart data.
- **Responsive**: Resize window from `1280px` -> `375px` -> `1280px` without axis label overlap or container overflow.
- **Edge Cases**: All-zero dataset, single data point, missing/null values, dark mode contrast.

## 7. Navigation, Tabs & Kanban
- **Functional**: Active route/tab highlighted (`aria-current` / `aria-selected`); mobile menu drawer opens/closes; Kanban cards move via drag-and-drop AND keyboard/menu action.
- **Responsive**: Horizontal tab list scrolls cleanly or switches to select on narrow mobile; Kanban columns scroll horizontally with snap on mobile.
- **Edge Cases**: Long tab labels, empty Kanban column drop target, deep breadcrumb truncation.
