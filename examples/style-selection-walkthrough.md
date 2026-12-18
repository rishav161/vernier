# End-to-End Agent Workflow Walkthrough

This example illustrates how an AI coding agent applies Vernier from initial prompt to verified UI.

## Scenario
User prompt: *"Build a billing & invoices page for our Next.js + Tailwind + shadcn/ui app."*

## Step-by-Step Execution
1. **Inspect Project**: Read `package.json` -> detects `next`, `react`, `tailwindcss`, `lucide-react`, `@radix-ui/react-dialog`. No new UI libraries installed.
2. **Understand Requirements**: Users need current plan summary, payment method, and searchable/filterable invoice history with mobile support.
3. **Select Design Direction**: Consult [design-styles.md](../references/design-styles.md) -> selects **Modern SaaS** (clean neutrals, 1px borders, `tabular-nums` for amounts/dates).
4. **Plan Architecture**:
   - Top summary grid (`grid-cols-1 md:grid-cols-3`)
   - Filterable invoice table (`components/tables-and-data-grids.md`) -> table on `md+`, stacked cards on `< 768px`.
   - `"Update Card"` modal (`components/modals-and-dialogs.md`) with focus trap and inline validation.
5. **Implement**: Build components using existing `components/ui/*` primitives and Lucide icons. Wire real search, status filter, and empty state.
6. **Run App**: Start `npm run dev` and confirm zero TypeScript/build errors.
7. **Browser Inspect**: Open `/billing` in browser DevTools.
8. **Test Desktop & Mobile**: Check `1280x800` (table alignment, right-aligned currency) and `375x812` (card transformation, zero horizontal overflow, 44px touch targets).
9. **Fix Issues**: Notice `"Download PDF"` button overlapped on `375px` -> adjust card header flex wrapping and re-test.
10. **Verify & Report**: Confirm fixes visually in browser and report only verified results.
