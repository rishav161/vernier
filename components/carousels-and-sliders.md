# Carousels & Sliders

## Design & Anatomy
- **Viewport & Track**: Overflow-hidden container with smooth horizontal track, consistent slide gap (`16px–24px`), and optional peek of the next slide to signal scrollability.
- **Controls**: Previous/Next icon buttons (`44x44px` hit target on mobile), pagination dots or numeric indicator (`1 / 5`), and optional pause/play toggle if auto-advancing.

## Implementation Pattern
- Prefer **Embla Carousel** if installed, or CSS **Scroll Snap** (`scroll-snap-type: x mandatory; scroll-snap-align: start;`) paired with `IntersectionObserver` / `scrollTo` for zero-dependency carousels.
- Keep slide heights uniform within a row using `align-items: stretch`.

## Interaction & Keyboard Model
- Support touch swipe, trackpad horizontal scroll, Previous/Next button clicks, and dot selection.
- **Keyboard**: `ArrowLeft` / `ArrowRight` moves slides when carousel controls or track is focused; `Tab` reaches Prev, Next, and dot buttons cleanly.
- Pause auto-advance (if enabled) on hover, focus-within, and `prefers-reduced-motion: reduce`.

## Accessibility (WCAG & ARIA)
- Container: `role="region"`, `aria-roledescription="carousel"`, `aria-label="Featured items"`.
- Slides: `role="group"`, `aria-roledescription="slide"`, `aria-label="1 of 5"`.
- Prev/Next buttons: `aria-label="Previous slide"` / `"Next slide"`, `disabled` (not hidden) at boundaries when non-looping.

## Responsive Behavior
- Adapt slides-per-view by breakpoint: `1` (or `1.15` peek) on mobile (`375px`), `2` on tablet (`768px`), `3–4` on desktop (`1280px`).
- Never place tiny `12px` arrows over busy photography without a high-contrast scrim or solid button surface.

## Edge Cases
- **1 slide only**: Hide Prev/Next arrows and dots automatically.
- **Variable image aspect ratios**: Enforce `aspect-ratio` (e.g., `16/9` or `4/3`) + `object-fit: cover` to prevent layout jumps.
- **Slow images**: Reserve aspect-ratio box and show skeleton background while loading.
