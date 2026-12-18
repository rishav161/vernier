# Skeletons & Empty States

## Design & Anatomy
- **Skeleton Loaders**: Muted neutral blocks (`--vn-bg-muted`) matching the **exact shape, line-height, and spacing** of the content they replace (avatar circle, 2 text bars, card frame), with subtle shimmer or pulse.
- **Empty States**: Centered container with a crisp muted icon (`40px–48px`), clear headline (`"No projects yet"`), 1-line helpful explanation, and 1 primary CTA (`"Create project"`).

## Implementation Pattern
- Match skeleton dimensions to real content to keep Cumulative Layout Shift (CLS) near `0`.
- Differentiate between **three distinct empty states**:
  1. **First-use empty**: Onboarding guidance + primary Create CTA.
  2. **Filtered/search empty**: `"No results for 'xyz'"` + `"Clear filters"` button.
  3. **Error empty**: `"Couldn't load data"` + `"Try again"` button.

## Interaction & Keyboard Model
- Skeletons are non-interactive (`pointer-events: none`).
- Empty-state CTA buttons (`Create`, `Clear filters`, `Retry`) must be real, keyboard-focusable `<button>` or `<a>` elements wired to actual handlers.

## Accessibility (WCAG & ARIA)
- Loading region: `aria-busy="true"` on the container and a single visually hidden or subtle `"Loading..."` `aria-live="polite"` status—do **not** add `aria-label="Loading"` to 20 individual skeleton rectangles (`aria-hidden="true"` on decorative skeleton shapes).
- Honor `prefers-reduced-motion: reduce` by disabling shimmer animation (use static muted fill).

## Responsive Behavior
- Render the same responsive grid/card skeleton count and column structure as the loaded state (`1` col mobile, `2` tablet, `3` desktop).
- Keep empty-state padding comfortable (`32px 16px` on mobile, `64px 24px` on desktop) and constrain copy width to `40ch`.

## Edge Cases
- **Flash of loading state**: For fast requests (`< 150ms`), delay skeleton display slightly or avoid jarring instant flashes where appropriate.
- **Partial failure**: If one dashboard widget fails while others succeed, show the error/retry state **only** inside that widget, not across the whole page.
