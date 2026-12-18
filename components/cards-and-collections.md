# Cards & Collections

## Design & Anatomy
- **Card Anatomy**: Optional media header (fixed `aspect-ratio`), concise eyebrow/badge, title (`<= 2` lines), brief metadata/description, and a clear footer or action area.
- **Visual Restraint**: Use `1px` border + subtle background contrast; avoid wrapping every single element in nested cards inside cards.
- **Collections**: Consistent grid gap (`16px–24px`), aligned baselines across cards in the same row (`display: flex; flex-direction: column; height: 100%;` with `margin-top: auto` on footer).

## Implementation Pattern
- Use intrinsic CSS Grid: `grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr))`.
- If the whole card is clickable, use a single `<a>` / `<button>` on the card title with an `::after` pseudo-element covering the card—never wrap block-level interactive buttons inside an `<a>`.

## Interaction & Keyboard Model
- Distinct hover border/elevation shift for clickable cards; static informational cards must **not** show `cursor: pointer` or hover lift.
- **Keyboard**: Clear `:focus-visible` outline around the entire clickable card or primary action.

## Accessibility (WCAG & ARIA)
- Use semantic list markup (`<ul>` / `<li>`) for card collections so screen readers announce item counts.
- Provide meaningful `alt` text on card images (or `alt=""` for purely decorative thumbnails).

## Responsive Behavior
- 1 column on mobile (`375px`), 2 columns on tablet (`768px`), 3–4 columns on desktop (`1280px`).
- On mobile, keep card padding compact (`16px`) and avoid horizontal card carousels unless intentionally browsing media.

## Edge Cases
- **Missing media**: Provide a clean fallback icon/pattern container of the exact same `aspect-ratio` so grid rows stay aligned.
- **Long titles**: Clamp to 2 lines (`line-clamp: 2`) with full title accessible.
- **Empty collection**: Show centered empty state with primary creation/reset action.
