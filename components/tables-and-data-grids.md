# Tables & Data Grids

## Design & Anatomy
- **Header**: Sticky `<thead>` with clear column labels, sort direction chevrons, and subtle bottom border (`1px solid var(--vn-border-default)`).
- **Rows**: Consistent vertical density (`40px` compact, `48px` default, `56px` comfortable), subtle hover highlight, distinct selected-row tint.
- **Alignment**: Left-align text; **right-align numbers, currency, and dates** with `font-variant-numeric: tabular-nums`.
- **Toolbar & Footer**: Search/filter bar + bulk action bar above; pagination and row-count summary below.

## Implementation Pattern
- Use semantic `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th scope="col">`, `<td>` for standard tables; use CSS Grid / `role="grid"` only for spreadsheet-like editable data grids.
- Support controlled sorting (`sortBy`, `sortDirection`), row selection (`selectedIds`), and server/client pagination cleanly.
- If `@tanstack/react-table`, MUI DataGrid, or AntD Table is already installed, use it rather than building a custom virtualization engine.

## Interaction & Keyboard Model
- Clicking a sortable column header cycles `asc` -> `desc` -> `none` (or `asc` <-> `desc`).
- Row checkboxes support Shift+Click range selection when practical.
- **Keyboard**: `Tab` moves across interactive controls (sort buttons, checkboxes, row action menus); in editable grids, arrow keys move between cells.

## Accessibility (WCAG & ARIA)
- Set `aria-sort="ascending" | "descending" | "none"` on sortable `<th>` elements (with a `<button>` inside `<th>`).
- Give the table an accessible `<caption>` or `aria-label`.
- Announce filter/sort result count changes politely (`aria-live="polite"` status text like `"Showing 12 of 48 results"`).

## Responsive Behavior
- **Never** let a wide table force horizontal scroll on the entire page.
- Choose one pattern at `< 768px`:
  1. **Card transformation**: Render each row as a structured card with `label: value` pairs and action menu at top-right.
  2. **Contained scroll + sticky column**: Wrap in `overflow-x: auto` with `position: sticky; left: 0` on the primary identifier column and a subtle right-edge shadow cue.

## Edge Cases
- **Empty / No matching results**: Show empty state inside the table container with a `"Clear filters"` button.
- **Long text**: Truncate with `text-overflow: ellipsis` + `max-width` and expose full text on hover/focus, or allow wrapping on description columns.
- **Loading**: Render skeleton rows matching the exact column widths and row height to avoid layout shift.
