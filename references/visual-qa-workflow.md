# Visual Quality Assurance (QA) Workflow

Building the code is only half the job. Every UI task must go through live verification before being declared complete.

## The 10-Step Loop

1. **Inspect the project**: Identify framework, styling system, design tokens, and existing components.
2. **Understand requirements**: Clarify user goals, data states, and responsive constraints.
3. **Select design direction**: Pick the right style from [design-styles.md](design-styles.md).
4. **Plan component architecture**: Define layout structure, breakpoints, and state flow.
5. **Implement the interface**: Build components with full states, accessibility, and responsive rules.
6. **Run the application**: Start the dev server (or build & preview) and confirm zero compile/type errors.
7. **Inspect in a browser**: Open the live URL using available browser/DevTools tools. Check console errors and failed network requests.
8. **Test desktop and mobile viewports**:
   - **Mobile**: `375x812` (check horizontal overflow, touch targets, stacked layouts, drawer/menu behavior).
   - **Tablet**: `768x1024` (check 2-column transitions, sidebar collapse, table readability).
   - **Desktop**: `1280x800` and `1440x900` (check max-width containment, alignment, whitespace balance).
9. **Identify visual and functional issues**:
   - Test interactive controls: open/close modals, switch tabs, filter tables, submit forms, trigger error/empty states, test keyboard `Tab` / `Escape` / `Enter`.
   - Look for clipped text, overlapping elements, low-contrast text, misaligned baselines, or awkward wrapping.
10. **Fix and re-verify**: Apply fixes and inspect again in the browser at both desktop and mobile sizes.

## Strict Integrity Rule

> **Never claim visual verification if browser or screenshot inspection was not actually performed.**
> If no browser tool or running server is available in your environment, explicitly state:
> *"Code and static checks were completed, but live browser/visual inspection was not performed."*
> Report only viewports, interactions, and checks you actually executed and observed.
