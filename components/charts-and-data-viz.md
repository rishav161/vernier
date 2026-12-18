# Charts & Data Visualization

## Design & Anatomy
- **Hierarchy**: Clear chart title, optional subtitle/timeframe, units on axes, subtle dashed gridlines (`1px` muted border), and clean color-blind-safe palette (avoid red/green-only encoding).
- **Tooltips**: Crisp floating card showing exact date/category, metric label, and `tabular-nums` value.
- **Legend**: Interactive toggleable legend items placed consistently (top-right or bottom).

## Implementation Pattern
- Use **Recharts** or **Chart.js** if installed; for simple sparklines or progress rings, lightweight SVG is cleaner than adding a chart library.
- Wrap Recharts in `<ResponsiveContainer width="100%" height={300}>` inside a parent with an explicit non-zero height.
- Never hardcode pixel widths on `<svg>` or `<canvas>` chart containers.

## Interaction & Keyboard Model
- Hovering or tapping a data point highlights the series and displays the tooltip.
- Clicking a legend item toggles series visibility when multiple series exist.
- **Keyboard**: Provide keyboard-focusable summary or timeframe controls (`7D`, `30D`, `90D`) and optional `"View data table"` toggle.

## Accessibility (WCAG & ARIA)
- Add `role="img"` and a descriptive `aria-label` (or `<figure>` + `<figcaption>`) summarizing the key trend.
- Provide a toggleable or visually hidden accessible `<table>` fallback for complex datasets so screen-reader users get exact values.
- Ensure axis labels and tooltips meet `>= 4.5:1` contrast in both light and dark modes.

## Responsive Behavior
- On mobile (`< 640px`):
  - Reduce tick count (`interval="preserveStartEnd"` or fewer X-axis ticks) so labels never collide or overlap.
  - Place legend below the chart instead of beside it.
  - Abbreviate large numbers (`$12.4k` instead of `$12,400.00`) on Y-axis ticks.

## Edge Cases
- **Empty dataset**: Show a clean empty-state overlay inside the chart frame (`"No data for selected period"`).
- **All-zero values**: Set a sensible Y-axis domain (e.g., `[0, 10]`) so the chart doesn't collapse into a flat broken line.
- **Single data point**: Render a visible dot/bar rather than an invisible 0-width line.
