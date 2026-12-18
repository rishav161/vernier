# Dropdowns & Multi-Selects

## Design & Anatomy
- **Trigger**: Matches standard input height (`36px–44px`), displays selected value (or chip list for multi-select), clear chevron icon, and optional clear (`×`) button.
- **Menu Popover**: Crisp border, `shadow-md`, `max-height: 280px` with internal scroll, optional search input at top for lists `> 8` items, and checkmarks on selected options.

## Implementation Pattern
- Prefer **Radix UI Select / Popover**, **shadcn/ui Command + Popover**, **MUI Select**, or **AntD Select** if installed.
- For custom builds, manage `isOpen`, `activeIndex`, `searchQuery`, and `selectedValues` cleanly; close on outside click (`pointerdown`) and `Escape`.
- Render multi-select chips with individual remove (`×`) buttons and a `+N more` summary badge when space is tight.

## Interaction & Keyboard Model
- `Enter`, `Space`, or `ArrowDown` opens the menu from the trigger.
- `ArrowUp` / `ArrowDown` moves highlight; `Home` / `End` jumps to first/last; `Enter` selects (and closes single-select, or toggles in multi-select).
- `Backspace` in an empty multi-select search input removes the last selected chip.
- `Escape` closes the menu and restores focus to the trigger.

## Accessibility (WCAG & ARIA)
- Trigger: `role="combobox"`, `aria-expanded`, `aria-controls="listbox-id"`, `aria-activedescendant="option-id"`.
- List: `role="listbox"`, `aria-multiselectable="true"` (for multi-select); items: `role="option"`, `aria-selected`.
- Chip remove buttons: `aria-label="Remove React"`.

## Responsive Behavior
- Auto-flip menu upward if insufficient space below trigger; constrain width to viewport (`max-width: calc(100vw - 24px)`).
- On mobile (`< 640px`), convert long searchable multi-selects into a **bottom sheet / full-height modal** for comfortable touch scrolling and typing.

## Edge Cases
- **Empty search**: Show `"No matching options"` (with optional `"Create ..."` action if creatable).
- **Disabled options**: Skip during keyboard arrow navigation.
- **Long option labels**: Truncate cleanly or wrap with adequate line-height; never widen the popover beyond the viewport.
