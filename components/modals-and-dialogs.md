# Modals & Dialogs

## Design & Anatomy
- **Backdrop**: Dimmed scrim (`rgba(0, 0, 0, 0.5)`) with optional subtle blur; clicking backdrop closes non-destructive dialogs.
- **Container**: Max width by purpose (`400px` confirm, `560px` form, `760px` detail), crisp border/shadow, `16px–24px` padding.
- **Regions**: Header (title + close `×` button), scrollable body (`overflow-y: auto`), and sticky footer (secondary Cancel left/right, primary Confirm/Save right).

## Implementation Pattern
- Use **Radix Dialog** / **shadcn/ui Dialog** if installed, or native HTML `<dialog>` (`showModal()`) for zero-dependency focus trapping and top-layer stacking.
- Lock background body scroll while open.
- Destructive confirmation dialogs must name the specific item (`"Delete 'Q4 Report'?"`) and use a danger-styled confirm button.

## Interaction & Keyboard Model
- **Focus Trap**: `Tab` and `Shift+Tab` cycle strictly within the dialog.
- **Initial Focus**: Focus the first form input (or Cancel button for destructive confirmations).
- **Dismissal**: `Escape` closes the dialog and **restores focus** to the trigger button that opened it.

## Accessibility (WCAG & ARIA)
- `role="dialog"` (or `role="alertdialog"` for destructive confirmations), `aria-modal="true"`.
- Link title via `aria-labelledby` and optional description via `aria-describedby`.
- Close button must have `aria-label="Close dialog"`.

## Responsive Behavior
- On mobile (`< 640px`), either:
  - Constrain width to `calc(100vw - 24px)` with `max-height: calc(100dvh - 32px)`, **or**
  - Present as a **bottom sheet** (`border-radius: 16px 16px 0 0`) anchored to the bottom with `env(safe-area-inset-bottom)` padding.

## Edge Cases
- **Tall content**: Scroll only the modal body; keep header and footer action buttons pinned and visible.
- **Unsaved form changes**: Prompt `"Discard unsaved changes?"` before closing on backdrop/Escape if dirty.
- **Async submit**: Keep dialog open with loading state on the confirm button until the request resolves or fails.
