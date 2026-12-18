# Kanban Boards

## Design & Anatomy
- **Columns**: Fixed or min-width columns (`280px–320px`) with subtle muted background (`--vn-bg-subtle`), header (status dot, column title, item count badge, `+` add button), and scrollable card stack.
- **Cards**: Crisp surface (`--vn-bg-surface`), `1px` border, concise title, priority/tag pill, assignee avatar, and due date/subtask count.
- **Drag Feedback**: Clear placeholder outline in target column and subtle tilt/elevation on the dragged card.

## Implementation Pattern
- Use `@dnd-kit/core` if installed; otherwise implement HTML5 Drag-and-Drop or pointer events **paired with** a card action menu (`"Move to -> Column"`).
- Keep board state normalized (`columns` + `tasksById`) for fast optimistic moves and clean undo support.

## Interaction & Keyboard Model
- **Mandatory non-drag alternative**: Every card must be movable via keyboard and touch **without** dragging (e.g., card menu `"Move to In Progress"` or `Space` to pick up + `ArrowLeft`/`ArrowRight` to move columns + `Space` to drop).
- Clicking a card opens a detail drawer/modal rather than cramming full forms inside the card.

## Accessibility (WCAG & ARIA)
- Announce drag-and-drop and keyboard moves via an `aria-live="assertive"` region (e.g., `"Moved 'Fix login bug' from To Do to In Progress"`).
- Each column is a `<section aria-label="In Progress, 4 items">`.

## Responsive Behavior
- **Desktop**: Horizontal multi-column board (`overflow-x: auto` inside the board container, never overflowing the page body).
- **Mobile (`< 768px`)**: Either:
  - Horizontal snap-scrolling columns (`scroll-snap-type: x mandatory; width: 85vw`), **or**
  - Column switcher tabs (`To Do (4) | Doing (2) | Done (8)`) showing one full-width column at a time.

## Edge Cases
- **Empty column**: Maintain a visible dashed drop zone (`min-height: 120px`) with `"Drop tasks here"` so empty columns remain usable targets.
- **WIP limits**: Highlight column header subtly if item count exceeds limit.
- **Long board / many cards**: Scroll card lists vertically per column while keeping column headers sticky.
