# Date & Time Pickers

## Design & Anatomy
- **Input Trigger**: Text input (supporting typed dates like `YYYY-MM-DD` or `MM/DD/YYYY`) paired with a calendar icon button.
- **Calendar Popover**: Month/year header with prev/next month controls, 7-column weekday grid (`Su–Sa` or `Mo–Su`), distinct **today** indicator, **selected** solid fill, and **in-range** subtle tint for range pickers.
- **Time Picker**: Clean scrollable hour/minute list or native `<input type="time">` depending on complexity.

## Implementation Pattern
- Use existing `react-day-picker`, `date-fns`, MUI DatePicker, or AntD DatePicker if present.
- For simple birthdates or single local dates, native `<input type="date">` / `<input type="time">` is often fastest and most reliable on mobile.
- Store and pass dates in ISO-8601 (`YYYY-MM-DD`) internally; format only for display using `Intl.DateTimeFormat`.

## Interaction & Keyboard Model
- Clicking the calendar icon opens the popover; typing into the input updates the calendar selection when valid.
- **Keyboard**: `ArrowLeft` / `ArrowRight` (±1 day), `ArrowUp` / `ArrowDown` (±7 days), `PageUp` / `PageDown` (±1 month), `Enter` / `Space` selects, `Escape` closes and returns focus.

## Accessibility (WCAG & ARIA)
- Calendar grid: `role="grid"`, `aria-label="Month Year"`.
- Day cells: `<button>` inside `role="gridcell"`, `aria-label="Tuesday, December 17, 2026"`, `aria-selected="true"` when chosen, `aria-disabled="true"` for out-of-bounds dates.
- Month navigation buttons: `aria-label="Previous month"` / `"Next month"`.

## Responsive Behavior
- On desktop, show a 1-month (or 2-month side-by-side for date ranges) popover.
- On mobile (`< 640px`), switch to a **1-month view** inside a centered dialog or bottom sheet with `44x44px` day cells so fingers don't mis-tap adjacent dates.

## Edge Cases
- **Min/Max & Disabled dates**: Visually mute and disable `minDate`/`maxDate` (e.g., past dates for bookings) and prevent keyboard selection.
- **Invalid typed input**: Show inline validation error instead of silently snapping to `Invalid Date`.
- **Timezones**: Never shift a date-only selection by UTC offset (avoid `new Date("2026-12-17")` midnight UTC bugs).
