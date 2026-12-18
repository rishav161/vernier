# Landing Page Engineering Guide (Mode A)

Use this guide **exclusively in Landing Page Mode** (marketing sites, SaaS landing pages, startup sites, portfolios, product launches, pricing pages). **Never** inject marketing hero banners, pricing tables, or testimonial carousels into Application UI Mode unless explicitly requested.

## 1. Anti-Cliché Composition Rule
Avoid the overused `"centered gradient hero + 3 icon cards + 3-column pricing + testimonial carousel"` template. Choose an intentional layout rhythm matched to the product:
- **Editorial / Narrative**: Strong serif/sans headline, asymmetric 2-column intro, sticky visual alongside scrolling story beats.
- **Product-First / Interactive**: Crisp headline + live interactive product preview or tabbed workflow right below the fold.
- **Bento Showcase**: Asymmetric grid combining metrics, micro-UI previews, and concise 2-line captions.
- **Launch / Hardware**: Full-bleed visual stage, tight copy (`<= 12` words per headline), spec strip, and edition/variant switcher.

## 2. Hero Composition & Above-the-Fold Hierarchy
- **One clear `<h1>`** (`clamp(2.25rem, 1.4rem + 3.2vw, 4.25rem)`), `line-height: 1.05–1.15`, `letter-spacing: -0.03em`, `max-width: 16ch–20ch`.
- **Subheadline**: 1–2 sentences (`max-width: 52ch`), `18px–20px`, muted ink (`>= 4.5:1` contrast).
- **CTA Pair**: 1 high-contrast primary CTA (`Start free`, `Book demo`) + 1 low-friction secondary action (`View live demo`, `Read docs`). Keep both `min-height: 44px`.
- **Visual Anchor**: Real UI preview, interactive widget, or art-directed illustration—never an empty decorative gradient box.

## 3. Navigation & Responsive Headers
- Sticky header (`56px–68px`) with brand mark, `<= 5` top-level links, and 1–2 right-aligned utility/CTA buttons.
- Include a `"Skip to main content"` link as the first focusable element.
- **Mobile (`< 768px`)**: Collapse links into a focus-trapped slide-over drawer or full-screen sheet with `44x44px` close button and `Escape` support.

## 4. Feature Storytelling & Product Showcases
- Lead with **user outcomes**, not feature lists.
- Alternate visual density across sections: Hero -> Logo/Trust Strip -> Interactive Showcase -> Bento/Split Deep-Dive -> Social Proof -> Pricing/FAQ -> Final CTA.
- Use interactive tabs, steppers, or before/after toggles so visitors can explore workflows without scrolling 10 screens.

## 5. Pricing, Testimonials, Logos & Social Proof
- **Logos**: Monochrome muted-ink SVGs (`opacity: 0.65–0.8`), consistent optical height (`24px–32px`), responsive wrap or accessible marquee (paused on hover/`prefers-reduced-motion`).
- **Pricing**: Working Monthly/Annual billing toggle (`aria-pressed`), clear per-seat/month unit (`tabular-nums`), single highlighted recommended tier (`1` primary accent border), and accessible feature list.
- **Testimonials**: Real role + company attribution; avoid fake-looking 5-star stock avatars.

## 6. Conversion CTAs & Lead-Generation Forms
- Keep lead/waitlist/contact forms minimal (`Email` or `Name + Email + Message`).
- Label every input explicitly (`<label htmlFor>`), validate on blur/submit, prevent double submission, and show inline error (`aria-describedby`) and clear success confirmation.

## 7. Landing-Page Visual Styles
Select one coherent direction (see [design-styles.md](design-styles.md) for tokens):
- **Editorial**: Serif display + crisp sans, generous margins, hairline rules.
- **Minimalist**: Monochrome canvas, stark typography, zero decorative clutter.
- **Premium / Apple-inspired**: High-craft neutrals, tight copy, precision spacing.
- **Futuristic / Dark Mode**: Deep `#09090B` canvas, subtle 1px border glow, crisp product UI.
- **Brutalist**: `0px` radii, thick `2px–3px` borders, hard offset shadows, bold contrast.
- **Creative**: Intentional asymmetry, kinetic type, custom SVG/canvas accents.

## 8. Animation & Scroll Interactions
- Animate **only `transform` and `opacity`** to maintain 60fps.
- Use `IntersectionObserver` for subtle scroll-reveal entrances (`translateY(12px)` -> `0`, `250ms–400ms` ease-out, `once: true`).
- **Mandatory**: Wrap all motion in `@media (prefers-reduced-motion: reduce)` so animations disable cleanly.

## 9. SEO, Accessibility, Performance & Responsive Rules
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<footer>`.
- Proper heading hierarchy (`h1` -> `h2` -> `h3`, never skip levels for styling).
- Set explicit `width`/`height` or `aspect-ratio` on media to keep CLS `0`; lazy-load below-the-fold images (`loading="lazy"`).
- Verify at `375px`, `768px`, and `1280px+` with zero horizontal overflow.
