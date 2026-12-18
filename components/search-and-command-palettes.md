# Search & Command Palettes

## Design & Anatomy
- **Inline Search**: Search icon left, input (`type="search"`), clear (`×`) button when non-empty, optional `⌘K` / `Ctrl+K` shortcut hint badge on desktop.
- **Command Palette (`⌘K`)**: Centered modal (`560px–640px` max width) near top third of viewport, prominent borderless search input at top, grouped results (`Pages`, `Actions`, `Recent`), keyboard shortcut hints right-aligned, and footer legend (`↑↓ Navigate  ↵ Select  Esc Close`).

## Implementation Pattern
- Use `cmdk` if already installed; otherwise build a focused dialog + filtered list with `activeIndex` state.
- Debounce remote search (`200ms–300ms`) and cancel stale requests (`AbortController`); filter local commands synchronously.
- Support `⌘K` (macOS) and `Ctrl+K` (Windows/Linux) global shortcut without hijacking browser shortcuts when typing in conflicting inputs if inappropriate.

## Interaction & Keyboard Model
- `ArrowDown` / `ArrowUp` cycles through visible items (wrapping cleanly or clamping at ends, skipping group headers).
- `Enter` executes the highlighted item and closes the palette.
- `Escape` clears the query first (optional) or closes the palette and restores focus to the previous element.

## Accessibility (WCAG & ARIA)
- Dialog: `role="dialog"`, `aria-modal="true"`, `aria-label="Command palette"`.
- Input: `role="combobox"`, `aria-expanded="true"`, `aria-controls="command-list"`, `aria-activedescendant="active-item-id"`.
- Results: `role="listbox"` with `role="option"` items and `aria-selected="true"` on the highlighted item.

## Responsive Behavior
- On mobile (`< 640px`):
  - Hide the desktop `⌘K` keyboard shortcut badge (touch users don't have `⌘K`).
  - Render the palette full-width near the top (`top: 12px`, `width: calc(100vw - 24px)`, `max-height: 70dvh`) so the on-screen mobile keyboard doesn't cover the results list!

## Edge Cases
- **Zero results**: Show `"No results for '...'"` with helpful fallback actions (e.g., `"Search documentation"`).
- **Highlighting**: Bold or highlight the matched substring safely (never use `dangerouslySetInnerHTML` with raw user input).
- **Empty query**: Show `"Recent"` or `"Suggested actions"` immediately on open.
