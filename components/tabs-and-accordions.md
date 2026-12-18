# Tabs & Accordions

## Design & Anatomy
- **Tabs**: Clear active indicator (2px bottom underline or segmented pill background), uniform horizontal padding, subtle hover state on inactive tabs.
- **Accordions**: Full-width trigger row (`min-height: 44px`), clear title, rotating chevron indicator (`180deg` on expand), hairline divider between items.

## Implementation Pattern
- **Tabs**: Use **Radix Tabs** / **Headless UI** or implement roving `tabindex` (`0` on active tab, `-1` on others). Use `<button>` for view-switching tabs and `<a href>` for route-based tab navigation.
- **Accordions**: Native `<details>` + `<summary>` works great for simple FAQs; use controlled state when coordinating single-open mode or animated height transitions.

## Interaction & Keyboard Model
- **Tabs**: `ArrowLeft` / `ArrowRight` moves focus (and activates or waits for `Enter`/`Space`); `Home` / `End` jumps to first/last tab; `Tab` moves focus into the active `tabpanel`.
- **Accordions**: `Enter` or `Space` toggles the panel; `Tab` moves between accordion headers and focusable elements inside open panels.

## Accessibility (WCAG & ARIA)
- **Tabs**: Container `role="tablist"`, buttons `role="tab"` with `aria-selected` and `aria-controls="panel-id"`, panels `role="tabpanel"` with `aria-labelledby="tab-id"`.
- **Accordions**: Trigger `<button aria-expanded="true|false" aria-controls="content-id">` inside a heading (`<h3>`) if used as section headers.

## Responsive Behavior
- **Tabs on mobile (`375px`)**: Never wrap 5+ tabs into an ugly 2-row pile. Either:
  - Enable smooth horizontal scroll (`overflow-x: auto; scrollbar-width: none; white-space: nowrap`) with edge fade cues, **or**
  - Switch segmented tabs to a clean `<select>` dropdown on `< 480px`.
- **Accordions**: Ideal for collapsing dense desktop sections or filter groups on mobile.

## Edge Cases
- **Lazy vs. Mounted Panels**: Preserve form input state when switching tabs if the user entered data, or warn before discarding.
- **Deep linking**: Sync active tab/accordion ID with URL query/hash (`?tab=billing`) when appropriate.
- **Overflowing labels**: Keep tab labels concise (1–2 words); never truncate active tab text mid-word.
