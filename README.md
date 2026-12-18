# Vernier — AI UI Engineering Skill

**Vernier** is a portable, open-source [Agent Skill](https://agentskills.io) that equips AI coding agents to build visually polished, responsive, accessible, and production-grade user interfaces.

Unlike generic prompt snippets, Vernier uses **progressive disclosure** (`SKILL.md` + focused `references/` + 19 `components/` guides + `examples/` + `assets/`) so agents load only the exact engineering rules they need—adapting to your existing frontend stack without forcing unnecessary dependencies.

---

## Key Capabilities

- **Four Explicit Operating Modes**:
  - **Mode A — Landing Page Mode**: Marketing sites, SaaS landing pages, startup/product launches, portfolios, and pricing pages (with dedicated [landing-pages.md](references/landing-pages.md) and 4 distinct [landing-page examples](examples/landing-pages/)).
  - **Mode B — Application UI Mode**: Dashboards, admin panels, CRMs, ERPs, and internal tools focused on data density, tables, forms, and workflows—without marketing fluff.
  - **Mode C — Targeted Enhancement Mode**: Scoped inspection and enhancement of a single page, component, or module (`Visual Polish`, `Premium Redesign`, or `Complete Redesign`) while preserving business logic and unrelated UI.
  - **Mode D — Full Application Transformation Mode**: End-to-end UI/UX/accessibility audit and phased modernization plan across an entire app.
- **12 Visual Design Styles**: Modern SaaS, Minimalist, Premium Enterprise, Glassmorphism, Neumorphism, Bento Grid, Editorial, Brutalist, Apple-inspired, Dark Mode, Material-inspired, and Creative/Experimental—selected by domain, never forced.
- **19 Component Implementation Guides**: Tables, carousels, cards, forms, multi-selects, date pickers, charts, modals, drawers, tabs, navigation, tooltips, calendars, Kanban boards, toasts, skeletons/empty states, file uploads, command palettes, and pagination/filtering.
- **Mandatory Responsive Engineering**: Mobile-first breakpoints, `clamp()` fluid typography, adaptive tables, `44x44px` touch targets, and zero horizontal overflow.
- **Framework-Aware**: Detects and respects React, Next.js, TypeScript, Vue, Angular, Tailwind CSS, CSS Modules, Vanilla CSS, shadcn/ui, Radix UI, MUI, Ant Design, Lucide, Recharts, Chart.js, Embla Carousel, and Framer Motion / Motion.
- **Visual QA Workflow**: Inspect -> plan -> build -> run -> browser-inspect across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) -> fix -> re-verify.

---

## Installation

### Option A: Universal Installer (Recommended)

Install via the Vercel Labs `skills` CLI (compatible with Vernier's root `SKILL.md` layout):

```bash
npx skills add rishav161/vernier
```

To install globally for all supported agents:

```bash
npx skills add rishav161/vernier -g
```

---

### Option B: Manual Installation

#### Windows (PowerShell)

```powershell
git clone https://github.com/rishav161/vernier.git
cd vernier
.\scripts\install.ps1 -Target agents -Scope global
```

Or copy directly into your project's `.agents\skills\vernier` folder:

```powershell
.\scripts\install.ps1 -Target agents -Scope project
```

#### macOS / Linux (Bash)

```bash
git clone https://github.com/rishav161/vernier.git
cd vernier
chmod +x scripts/install.sh
./scripts/install.sh --target agents --scope global
```

---

### Option C: Agent-Specific Installation

Copy or clone the `vernier` folder into the target agent's skills directory (or pass `-Target <agent>` / `--target <agent>` to the install script):

| AI Agent | Global Skills Path | Project-Local Skills Path | Script Flag |
| :--- | :--- | :--- | :--- |
| **Claude Code** | `~/.claude/skills/vernier` | `.claude/skills/vernier` | `claude` |
| **Cursor** | `~/.cursor/skills/vernier` | `.cursor/skills/vernier` | `cursor` |
| **Codex** | `~/.codex/skills/vernier` | `.agents/skills/vernier` | `codex` |
| **Gemini CLI** | `~/.gemini/skills/vernier` | `.gemini/skills/vernier` | `gemini` |
| **Antigravity** | `~/.gemini/antigravity/skills/vernier` | `.agents/skills/vernier` | `antigravity` |
| **Universal (`.agents`)** | `~/.agents/skills/vernier` | `.agents/skills/vernier` | `agents` |

Example for Claude Code on Windows PowerShell:

```powershell
.\scripts\install.ps1 -Target claude -Scope global
```

---

### Option D: ZIP Installation

1. Download the repository ZIP from [github.com/rishav161/vernier](https://github.com/rishav161/vernier) (`Code -> Download ZIP`).
2. Extract the archive and rename the extracted folder from `vernier-main` to **`vernier`** (important: the Agent Skills specification requires the folder name to match `name: vernier` in `SKILL.md`).
3. Move the `vernier` folder into your agent's skills directory (e.g., `~/.agents/skills/vernier` or `.claude/skills/vernier`).

---

## Usage

Once installed, Vernier works in two ways:

1. **Explicit invocation**: Type `/vernier` followed by your UI request (in agents that support slash-command skill triggers).
2. **Automatic activation**: Ask your agent to build or review a UI. The agent reads `SKILL.md`'s frontmatter description and selects the right mode automatically.

### Examples by Operating Mode

- **Mode A (Landing Page)**:
  `/vernier Build a SaaS landing page for an AI billing platform with an interactive workflow showcase and monthly/annual pricing.`
- **Mode B (Application UI)**:
  `/vernier Build a responsive CRM orders dashboard with a collapsible sidebar, KPI cards, and filterable data table.`
- **Mode C (Targeted Enhancement)**:
  `/vernier Upgrade only the CheckoutForm component with better spacing, inline validation, and mobile keyboard types without changing the API logic.`
- **Mode D (Full Application Transformation)**:
  `/vernier Audit the entire admin app for design inconsistencies, responsiveness, and accessibility, then propose a phased transformation plan.`

---

## Compatibility Matrix

| Agent / Tool | `npx skills add` | Install Script (`ps1`/`sh`) | Manual / ZIP | Invocation | Audit Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Antigravity** | Verified (`skills@1.11.0`) | Verified (`install.ps1`) | Supported | Auto / `.agents/skills` | **Tested (Windows)** |
| **Claude Code** | Supported by `skills` CLI | Documented (`claude`) | Documented | `/vernier` & Auto | Documented (untested) |
| **Cursor** | Supported by `skills` CLI | Documented (`cursor`) | Documented | `/vernier` & Auto | Documented (untested) |
| **Codex** | Supported by `skills` CLI | Documented (`codex`) | Documented | Auto / Skill mention | Documented (untested) |
| **Gemini CLI** | Supported by `skills` CLI | Documented (`gemini`) | Documented | Auto / Skill mention | Documented (untested) |

---

## Updating & Uninstalling

### Update
- **Universal CLI**: `npx skills update` (or re-run `npx skills add rishav161/vernier`).
- **Git / Script**: `git pull` inside your cloned `vernier` repo and re-run `scripts/install.ps1` or `scripts/install.sh`.

### Uninstall
- **Universal CLI**: `npx skills remove vernier`
- **Windows PowerShell**: `.\scripts\install.ps1 -Target agents -Scope global -Uninstall`
- **macOS / Linux**: `./scripts/install.sh --target agents --scope global --uninstall`
- **Manual**: Delete the `vernier` folder from the corresponding skills directory.

---

## Repository Structure

```text
vernier/
├── SKILL.md                          # Agent Skills entry point & workflow router
├── README.md                         # Installation, usage, and documentation
├── LICENSE                           # MIT License (Rishav Jaiswal)
├── references/                       # Core architecture, style, responsive & QA guides
├── components/                       # 19 component-specific engineering guides
├── examples/                         # Working dashboard, landing page, table & Cmd+K examples
├── assets/                           # Design tokens (CSS & Tailwind v4 bridge)
└── scripts/                          # Spec validator (validate_skill.py) & installers
```

### Validate Locally

Run the zero-dependency Python validator to verify `SKILL.md` frontmatter, internal links, and component guide completeness:

```bash
python scripts/validate_skill.py
```

---

## License

MIT License — Copyright (c) 2026 **Rishav Jaiswal**. See [LICENSE](LICENSE) for details.
