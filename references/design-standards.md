# Professional Design Standards & Anti-Patterns

Every interface built with Vernier must adhere to these foundational engineering and visual standards.

## 1. Spacing & Layout Rhythm
- Use a **4px / 8px base scale** (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64px`). Never invent arbitrary one-off values like `13px` or `27px`.
- **Proximity principle**: Related items use tighter spacing (`4px–8px`); distinct groups use larger spacing (`24px–48px`).
- **Consistent container padding**: Pick one card padding tier per density level (e.g., `16px` compact, `20px–24px` standard, `32px` spacious) and apply it uniformly.

## 2. Typography Hierarchy
- Limit to **1–2 font families** (e.g., 1 sans/serif + 1 monospace for code/IDs).
- Define a clear scale with distinct size + weight + line-height jumps:
  - **Display / Page Title**: `24px–44px`, weight `600–700`, line-height `1.15–1.25`, tight tracking (`-0.02em`).
  - **Section Heading**: `18px–22px`, weight `600`, line-height `1.25–1.35`.
  - **Body**: `14px–16px`, weight `400`, line-height `1.5–1.6`.
  - **Caption / Meta**: `12px–13px`, weight `500`, muted ink.
- Always enable `font-variant-numeric: tabular-nums` on tables, KPIs, prices, timers, and counters so numbers align vertically.

## 3. Color & Contrast
- Use **semantic tokens** (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--border-default`, `--accent`) rather than raw hex values scattered through components. See [assets/design-tokens.css](../assets/design-tokens.css).
- **WCAG AA minimum**:
  - Normal text (`< 18px` or `< 14px` bold): **>= 4.5:1** contrast ratio.
  - Large text (`>= 18px` or `>= 14px` bold) & UI borders/icons: **>= 3:1** contrast ratio.
- Use the **60-30-10 rule**: 60% neutral canvas, 30% secondary surfaces/borders, 10% primary accent + semantic status colors.

## 4. Radii, Shadows & Borders
- **Nested radius rule**: Inner radius = Outer radius - padding (e.g., `16px` card with `8px` padding -> `8px` inner button/input).
- Prefer crisp `1px` borders for structural separation; reserve medium/large shadows for elevated layers (dropdowns, modals, popovers, sticky bars).

## 5. Iconography
- Use **one consistent icon library** (e.g., Lucide) with uniform stroke weight (`1.5px–2px`) and optical sizing (`16px` inline, `20px` toolbar, `24px` header).
- Every icon-only button **must** have an `aria-label` and visible tooltip or title.

## 6. Complete Interactive States
Every interactive element and data view must handle all applicable states:
- **Controls**: `default`, `hover`, `focus-visible` (high-contrast ring), `active`, `disabled`, `loading`.
- **Views / Async Data**:
  - **Loading**: Skeleton matching the final layout shape (avoid layout shift).
  - **Empty**: Clear explanation + primary action to create/reset.
  - **Error**: Actionable message + retry button (never fail silently).
  - **Success**: Immediate visual feedback (inline state, toast, or updated view).

## 7. Explicit Anti-Patterns (Never Do These)
- Generic AI-generated "purple/blue neon gradient on dark card" templates regardless of domain.
- Excessive gradients, rainbow badges, or random uncoordinated colors.
- Unnecessary glassmorphism on flat light/dark backgrounds where it hurts readability.
- Oversized rounded cards (`rounded-3xl`) wrapping every tiny piece of text.
- Decorative blobs, floating badges, or fake metrics without user value.
- **Non-functional buttons, dead links, or fake interactions** (e.g., search inputs that don't filter, tabs that don't switch, "Export" buttons that do nothing).
- Inconsistent spacing, misaligned baselines, or clipped text without `title`/tooltip or wrapping strategy.
