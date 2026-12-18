# Calendars & Timelines

## Design & Anatomy
- **Calendar (Month / Week / Day)**: Clear header with Today button, Prev/Next navigation, view switcher (`Month | Week | Day`), color-coded event pills with time + title, and distinct current-time indicator line.
- **Timeline (Activity / Audit / Roadmap)**: Vertical rail (`2px` muted line) with status nodes (dot/icon), timestamp (`tabular-nums`), actor/title, and concise expandable details.

## Implementation Pattern
- Use `date-fns` or `Intl.DateTimeFormat` for locale-aware week starts, month names, and time formatting.
- For complex scheduling calendars, use existing project calendar libs if present; for activity timelines, a clean semantic `<ol>` with CSS Grid/Flexbox is best.

## Interaction & Keyboard Model
- Clicking an event opens a detail popover/drawer; clicking an empty slot triggers `"Create event"` prefilled with that date/time.
- **Keyboard**: Arrow keys navigate days/slots; `Enter`/`Space` opens selected event or slot; `t` shortcut jumps to Today when not typing in an input.

## Accessibility (WCAG & ARIA)
- Calendar grid uses `role="grid"` with descriptive `aria-label` on each date cell (`"December 17, 2026, 2 events"`).
- Event pills must meet `>= 4.5:1` text contrast—use a tinted background with dark text (or solid dark pill with white text), never pale pastel text.
- Timelines use `<ol>` so screen readers announce chronological step count.

## Responsive Behavior
- **Month Grid on Mobile (`< 640px`)**: Full text event pills don't fit in 7 narrow `48px` columns. Switch to **dot indicators** on the month grid + an **agenda list below** for the selected day, or default mobile to **Agenda / Day view**.
- **Timelines**: Stack timestamp above the event title on `< 480px` instead of forcing a cramped 2-column horizontal row.

## Edge Cases
- **Overlapping events**: Split column width cleanly (`50% / 50%`) in Week/Day view or show `"+3 more"` popover in Month view.
- **All-day / multi-day events**: Render in a dedicated top strip above timed hourly slots.
- **Timezone differences**: Display the active timezone clearly (e.g., `UTC+5:30`).
