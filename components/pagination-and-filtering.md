# Pagination & Filtering

## Design & Anatomy
- **Filter Bar**: Compact horizontal row of search input + facet dropdowns (Status, Category, Date) + active filter chips + `"Reset all"` link when filters are active.
- **Pagination**: Clear page range summary (`"Showing 21–40 of 128"`), Prev/Next buttons, numbered page pills with ellipsis (`1 ... 4 [5] 6 ... 12`), and optional page-size selector.

## Implementation Pattern
- Sync filter & page state to **URL search params** (`?status=active&page=2`) whenever the view is shareable or bookmarkable; reset `page` to `1` whenever a filter changes!
- Choose pagination style by UX need:
  - **Numbered pages**: Admin tables, search results, catalogs.
  - **Cursor / "Load more"**: Activity feeds, logs, timelines.

## Interaction & Keyboard Model
- Clicking a filter chip `×` removes that single filter immediately; `"Clear all"` resets all facets.
- Scroll smoothly to the top of the list/table when changing pages.
- **Keyboard**: All page buttons and filter chips are real `<button>` or `<a>` elements with clear `:focus-visible` outlines.

## Accessibility (WCAG & ARIA)
- Wrap pagination in `<nav aria-label="Pagination">`.
- Set `aria-current="page"` on the active page button, and `disabled` (or `aria-disabled="true"`) on Prev (page 1) / Next (last page).
- Filter chip remove buttons: `aria-label="Remove Status: Active filter"`.

## Responsive Behavior
- **Filters on mobile (`< 640px`)**: Collapse multi-facet filter bars behind a `"Filters (3)"` button that opens a clean **filter drawer/sheet** with `"Apply"` and `"Reset"` actions—keep the search bar visible above.
- **Pagination on mobile**: Replace 9 page-number buttons with compact **`← Previous` | `Page 5 of 12` | `Next →`** controls (`44x44px` tap targets).

## Edge Cases
- **Out-of-range page** (e.g., `?page=99` after filtering): Automatically clamp or redirect to page 1.
- **Single page**: Hide page number buttons when `totalPages <= 1` (keep total count summary if helpful).
- **Combined filters returning 0 items**: Show clear empty state with `"Reset filters"` button.
