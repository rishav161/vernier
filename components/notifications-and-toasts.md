# Notifications & Toasts

## Design & Anatomy
- **Toast**: Compact floating banner (`320px–400px` max width), semantic status icon (info, success, warning, error), concise title + optional 1-line description, optional Undo/Retry action button, and close (`×`) button.
- **Inline Banner / Alert**: Full-width contextual strip inside a page or form for persistent warnings/errors.

## Implementation Pattern
- Use `sonner`, `react-hot-toast`, or existing notification provider if installed; otherwise build a lightweight context/queue with max 3 visible toasts stacked cleanly (`8px` gap).
- **Auto-dismiss rules**:
  - Success/Info: auto-dismiss after `4000ms–5000ms` (pause timer on hover/focus).
  - **Error / Actionable (Undo)**: Persist until dismissed or `8000ms+` so users never miss failures.

## Interaction & Keyboard Model
- Clicking `×` dismisses immediately; clicking `"Undo"` runs the callback and dismisses.
- Never steal focus when a toast appears (toasts are non-modal).
- Provide a keyboard shortcut or clear close button (`aria-label="Dismiss notification"`).

## Accessibility (WCAG & ARIA)
- Container: `role="region"` with `aria-label="Notifications"`.
- Status toasts: `role="status"` (`aria-live="polite"`).
- Error/critical toasts: `role="alert"` (`aria-live="assertive"`).
- Ensure semantic colors (green/amber/red) are paired with distinct icons and text—never color alone.

## Responsive Behavior
- **Desktop**: Bottom-right or top-right corner (`16px–24px` inset, `z-index: var(--vn-z-toast)`).
- **Mobile (`< 640px`)**: Top-center or bottom-center full-width (`calc(100vw - 24px)`) above any fixed bottom navigation bar (`env(safe-area-inset-bottom)`).

## Edge Cases
- **Rapid burst of events**: Deduplicate identical messages or cap visible stack at 3 toasts to avoid covering the UI.
- **Long error messages**: Truncate or keep concise in toast; link `"View details"` to an inline alert or modal.
- **Reduced motion**: Fade opacity instead of sliding across the screen when `prefers-reduced-motion: reduce`.
