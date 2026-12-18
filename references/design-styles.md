# Visual Design Styles & Selection Matrix

Never force a single aesthetic onto every project. Select the visual direction based on **domain, user task, data density, and brand tone** before writing any layout or CSS.

## Style Selection Matrix

| Project / Domain | Primary Recommended Style | Secondary Alternative | Key Priority |
| :--- | :--- | :--- | :--- |
| B2B SaaS / Developer Tool | **Modern SaaS** | **Dark Mode** | Clarity, fast scanning, crisp borders |
| Financial / Legal / Ops Console | **Premium Enterprise** | **Minimalist** | High data density, tabular alignment, trust |
| Portfolio / Writing / Docs | **Editorial** | **Minimalist** | Typography hierarchy, reading rhythm |
| Consumer Hardware / Lifestyle | **Apple-inspired** | **Bento Grid** | Craft, whitespace, subtle depth |
| Product Launch / Feature Showcase | **Bento Grid** | **Modern SaaS** | Modular storytelling, scannable cards |
| Media / Creative / Music / Spatial | **Glassmorphism** (scoped) | **Creative & Experimental** | Depth over rich media backdrops |
| Utility / Focus / Note-taking | **Minimalist** | **Apple-inspired** | Zero distraction, content-first |
| Indie / Design Tool / Art | **Brutalist** | **Creative & Experimental** | Bold contrast, raw geometry, personality |
| Android / Cross-platform Workspace | **Material-inspired** | **Modern SaaS** | Tactile states, elevation layers, motion |
| Audio / Hardware Control Surface | **Neumorphism** (scoped) | **Dark Mode** | Tactile controls, clear active states |

---

## The 12 Visual Styles

### 1. Modern SaaS
- **Character**: Clean neutral canvas (`#FFFFFF` / `#F8FAFC`), crisp 1px borders (`#E2E8F0`), single focused accent color, subtle shadows only on floating layers.
- **Typography**: Geometric sans (`Inter`, `Plus Jakarta Sans`), medium-weight headings (`600`), tabular numerals for metrics.
- **Radii & Elevation**: `6px–10px` radii, flat cards with `1px` border; `shadow-md` reserved for popovers/dialogs.
- **Avoid**: Heavy gradients on every card or multi-color neon badges.

### 2. Minimalist
- **Character**: Monochrome-first palette, generous whitespace, hairline dividers, typography doing the heavy lifting instead of boxes.
- **Typography**: Tight tracking on display headings, generous line-height (`1.6`) on body text.
- **Radii & Elevation**: `0px–6px` radii, zero drop shadows on static elements.
- **Avoid**: Removing affordances—interactive controls must still look clickable and have clear focus rings.

### 3. Premium Enterprise
- **Character**: High information density without clutter, muted slate/zinc neutrals, restrained status colors, compact control heights (`32px–36px`), sticky headers.
- **Typography**: Clear micro-hierarchy (`12px` uppercase/tracked labels, `14px` body, `tabular-nums` everywhere).
- **Radii & Elevation**: `4px–8px` radii, crisp 1px borders, clear row hover and selection states.
- **Avoid**: Oversized `24px` card padding or giant hero banners inside operational workflows.

### 4. Glassmorphism
- **Character**: Translucent surfaces (`rgba` + `backdrop-filter: blur(12px–20px)`) with a `1px` semi-transparent highlight border (`rgba(255,255,255,0.2)`).
- **Scope Rule**: **Only use over rich photography, gradients, or layered canvases** (e.g., floating toolbars, media overlays, OS-style HUDs). Never apply glassmorphism to plain white or flat gray pages.
- **Accessibility**: Always verify text contrast (>= 4.5:1) regardless of what scrolls behind the frosted layer; use a higher opacity fallback (`0.82+`).

### 5. Neumorphism
- **Character**: Soft extruded surfaces using paired light and dark shadows on a matching mid-tone background (`#E6E9EF` or `#23262B`).
- **Scope Rule**: Best suited for **tactile controls** (toggles, dials, media players, calculators), not dense text tables or complex forms.
- **Accessibility**: Standard neumorphism fails contrast easily—always pair extruded controls with a clear `1px` inner border or accent indicator for active/focus states.

### 6. Bento Grid
- **Character**: Asymmetric CSS Grid modules (`grid-template-columns: repeat(auto-fit, ...)` or explicit 4/6/12-col spans) mixing KPIs, visuals, and short copy.
- **Rules**: Maintain uniform gap (`16px–24px`) and consistent outer radius (`16px–20px`). Collapse cleanly to a 1- or 2-column stack on mobile without awkward orphan tiles.

### 7. Editorial
- **Character**: Magazine-inspired layout, serif + sans pairing (e.g., `Newsreader` / `Playfair Display` + `Inter`), strong typographic scale, asymmetric columns, pull quotes, and generous margins.
- **Line Length**: Constrain prose to `60ch–72ch` for comfortable reading.

### 8. Brutalist
- **Character**: High-contrast black/white + raw primary accents, `0px` border radius, thick `2px–3px` solid borders, hard offset shadows (`4px 4px 0 #000`), exposed grid lines, monospace metadata.
- **Guardrail**: Keep layout predictable and keyboard/screen-reader accessibility intact—brutalist visuals never excuse broken UX.

### 9. Apple-inspired
- **Character**: Precision alignment, high-craft neutral surfaces (`#F5F5F7` / `#1D1D1F`), subtle inner borders, smooth spring-like transitions, large confident display type, and clean SF-like proportions.
- **Rules**: Keep copy concise; let product visuals and negative space breathe.

### 10. Dark Mode
- **Character**: Deep neutral surfaces (`#09090B` -> `#18181B` -> `#27272A`) using **surface lightness** to convey elevation instead of heavy black shadows.
- **Rules**: Never use pure `#000000` everywhere with harsh `#FFFFFF` text—use `#FAFAFA` / `#E4E4E7` for primary text and `#A1A1AA` for secondary text. Desaturate accent colors slightly so they don't vibrate on dark backgrounds.

### 11. Material-inspired
- **Character**: Tonal surface hierarchy, clear state layers (hover/focus/pressed ripples or tint overlays), rounded pill buttons and FABs, well-defined elevation tiers.
- **Rules**: Follow consistent `4dp/8dp` spacing and clear container-vs-content contrast.

### 12. Creative & Experimental
- **Character**: Intentional asymmetry, kinetic typography, custom SVG/canvas accents, scroll-linked or pointer-reactive micro-interactions.
- **Guardrail**: Always honor `prefers-reduced-motion: reduce`, maintain `>= 60fps` animations (transform/opacity only), and keep core navigation and forms rock-solid.
