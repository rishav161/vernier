# Forms & Inputs

## Design & Anatomy
- **Field Stack**: Label above input (`6px` gap), input (`36px–44px` height), helper text or inline error below (`4px–6px` gap).
- **Visual Clarity**: Distinct `1px` border (`--vn-border-default`), high-contrast focus ring (`--vn-accent`), clear error border + icon + message (never color alone).
- **Grouping**: Group related fields under `<fieldset>` + `<legend>` with generous vertical spacing (`20px–24px`) between sections.

## Implementation Pattern
- Use controlled or `react-hook-form` / native `<form>` validation consistently with the project's stack.
- Always pair `<label htmlFor="id">` with `<input id="id">`. Never use `placeholder` as a replacement for a visible label.
- Set `type`, `inputMode`, and `autoComplete` (`email`, `tel`, `numeric`, `current-password`, `postal-code`).

## Interaction & Keyboard Model
- Validate on blur (after first touch) and on submit; clear field errors immediately as the user fixes the value.
- Prevent double submission: disable submit button + show spinner/`"Saving..."` text while async submit is in flight.
- **Keyboard**: `Enter` submits single-page forms; `Tab` follows logical visual order.

## Accessibility (WCAG & ARIA)
- Link helper and error text via `aria-describedby` and set `aria-invalid="true"` when invalid.
- Mark required fields clearly (text or `*` with legend) and use `required` / `aria-required="true"`.
- On submit failure, move focus to the first invalid field or an error summary banner (`role="alert"`).

## Responsive Behavior
- Single-column layout on mobile (`< 640px`); multi-column rows only on `md+` for short paired fields (e.g., First/Last Name, City/Zip).
- Keep input `font-size >= 16px` on mobile to prevent iOS Safari zoom-on-focus.
- Make primary submit button full-width on mobile, right- or left-aligned auto-width on desktop.

## Edge Cases
- **Unsaved changes**: Warn before discarding dirty forms on navigation/modal close.
- **Password fields**: Include a working `"Show password"` toggle (`aria-pressed`).
- **Server errors**: Surface field-specific or form-level errors cleanly without wiping user input.
