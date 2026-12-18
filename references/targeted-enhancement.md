# Targeted Enhancement Workflow (Mode C)

Use this workflow when the user wants to improve, polish, or redesign **a specific page, component, section, or module** without rewriting the rest of the application.

## Core Rule
**Never silently transform an entire application when the user asks for one component or page.** Preserve existing business logic, routes, API contracts, data structures, and unrelated UI.

## Step 1: Project & Target Discovery
Inspect the codebase to map:
1. **Routes & Pages**: `app/`, `pages/`, `src/routes/`, router config.
2. **Shared Layouts**: Root layout, shells, headers, sidebars, footers.
3. **Components & Feature Modules**: `components/`, `features/`, `modules/`.
4. **Design Tokens & Styling**: `tailwind.config.*`, CSS variables, theme provider.
5. **Framework & Libraries**: `package.json` dependencies (do not add redundant libs).

## Step 2: Clarify Target If Scope Is Unclear
If the user says something broad like *"Make my UI look better"* or *"Fix the dashboard"* without naming a target:
- Present **3–6 concrete enhancement targets** found in the project (e.g., `1. Sidebar & Topbar Layout`, `2. Orders Data Table`, `3. Settings Form`, `4. Login Page`).
- Ask one concise question for the user to pick the target(s) and desired intensity.

## Step 3: Choose Enhancement Intensity
Match the user's request to one of three levels:
1. **Visual Polish**: Fix spacing, typography hierarchy, contrast, alignment, borders, and responsive overflow while keeping the existing DOM structure.
2. **Premium Redesign**: Upgrade layout composition, component states (loading/empty/error), micro-interactions, and mobile adaptation while preserving props, APIs, and business logic.
3. **Complete Component/Page Redesign**: Re-architect the selected target's UI structure from scratch (within the project's framework and tokens) while keeping external route/API interfaces intact.

## Step 4: Pre-Edit Assessment (Before Major Changes)
For **Premium Redesign** or **Complete Redesign**, briefly state before editing:
- **Current Design**: What the target currently renders.
- **Identified Issues**: Specific visual, responsive, accessibility, or interaction gaps.
- **Proposed Improvements**: Concrete changes and how existing logic/APIs will be preserved.

## Step 5: Scoped Implementation & Verification
- Edit **only** the selected target (and any directly coupled styles/types).
- Verify functional interactions, responsive viewports (`375px`, `768px`, `1280px`), keyboard navigation, and zero regressions on neighboring routes/components.
