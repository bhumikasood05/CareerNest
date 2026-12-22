# 04 — Branding & Design System

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  
> **Design Direction:** Premium SaaS · Minimal · Modern · Elegant · Student-Friendly  

---

## 1. Brand Personality

| Trait | Meaning in UI |
| :--- | :--- |
| **Calm** | Generous whitespace, muted neutrals, zero aggressive pop-ups or visual clutter. |
| **Structured** | Clear card grids, disciplined alignment, scannable typography, predictable actions. |
| **Encouraging** | Positive progress indicators, actionable empty states, warm microcopy without cheesy gamification. |
| **Professional** | Commercial-grade SaaS polish suitable for recruiters, placement cells, and portfolio reviews. |

**Brand Voice:** Clear, concise, respectful, action-oriented.  
*Example:* "3 deadlines this week" instead of "OMG hurry up!"

---

## 2. Color System

Designed with high contrast (WCAG AA compliant for body and interactive text) across both **Light** and **Dark** modes.

### Light Mode Tokens (`:root`)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#F8FAFC` | Primary app canvas |
| `--color-surface` | `#FFFFFF` | Cards, sidebar, modals, top bar |
| `--color-surface-subtle` | `#F1F5F9` | Hover surfaces, table headers, input fills |
| `--color-border` | `#E2E8F0` | Structural borders & dividers |
| `--color-text` | `#0F172A` | Primary headings and body copy |
| `--color-text-muted` | `#475569` | Secondary copy and descriptions |
| `--color-text-subtle` | `#64748B` | Captions, metadata, placeholders |
| `--color-primary` | `#4338CA` | Primary CTAs, active nav, key accents |
| `--color-primary-hover` | `#3730A3` | Button hover state |
| `--color-primary-soft` | `#EEF2FF` | Active nav pill, accent badge tint |
| `--color-teal` | `#0D9488` | Positive growth, offers, completed goals |
| `--color-teal-soft` | `#F0FDFA` | Success badge tint |
| `--color-amber` | `#D97706` | Assessments, upcoming deadlines |
| `--color-amber-soft` | `#FFFBEB` | Warning badge tint |
| `--color-rose` | `#E11D48` | Rejected status, overdue deadlines, destructive actions |
| `--color-rose-soft` | `#FFF1F2` | Danger badge tint |

### Dark Mode Tokens (`[data-theme="dark"]`)
Deep slate surfaces (`#0B1120` canvas, `#111827` surface, `#1E293B` subtle, `#283548` border) paired with brightened Indigo (`#818CF8`), Teal (`#2DD4BF`), Amber (`#FBBF24`), and Rose (`#FB7185`) accents so contrast stays crisp during late-night study sessions.

---

## 3. Typography

- **Display / Headings:** `Plus Jakarta Sans` (Weights: 600, 700, 800)
- **Body / UI Controls / Data:** `Inter` (Weights: 400, 500, 600)
- **Monospace / Numeric Data Badges:** `JetBrains Mono` (Weights: 500)

| Role | Size | Weight | Line Height |
| :--- | :--- | :--- | :--- |
| Page Title | `1.65rem` (26px) | 700 | 1.2 |
| Section Heading | `1.125rem` (18px) | 600 | 1.3 |
| Card Title | `0.95rem` (15px) | 600 | 1.35 |
| KPI Value | `1.85rem` (30px) | 700 | 1.1 |
| Body Text | `0.875rem` (14px) | 400 | 1.55 |
| Small / Meta | `0.78rem` (12.5px) | 500 | 1.4 |
| Badge / Label | `0.72rem` (11.5px) | 600 | 1.2 |

---

## 4. Spacing, Radii & Elevation

- **Spacing Scale:** `4px` base (`4, 8, 12, 16, 20, 24, 32, 40, 48`)
- **Border Radii:** `--radius-sm: 8px`, `--radius-md: 12px`, `--radius-lg: 16px`, `--radius-pill: 9999px`
- **Elevation:** Flat-first with crisp `1px` borders; subtle layered shadows only on hovered cards, dropdowns, and modals (`--shadow-sm`, `--shadow-md`, `--shadow-lg`).

---

## 5. Responsive Breakpoints

- **Desktop (`>= 1024px`):** Fixed 256px sidebar, multi-column KPI and analytics grids.
- **Tablet (`768px – 1023px`):** Collapsible sidebar drawer, 2-column grids.
- **Mobile (`< 768px`):** Slide-over navigation drawer, single-column stacked cards, horizontally scrollable Kanban board and tables, touch-friendly 40px+ buttons.

---

## 6. Core Component Inventory

- **Layout:** `AppShell`, `Sidebar`, `TopBar`, `PageHeader`
- **Feedback & States:** `StatusBadge`, `ToastProvider` (notifications), `EmptyState`, `ConfirmDialog`
- **Overlays:** `Modal` (accessible keyboard `Escape` + backdrop close + scroll lock)
- **Data Display:** `StatCard`, `ProgressBar`, Recharts themed tooltips
- **Inputs:** Styled text inputs, selects, textareas, checkboxes, toggles, range sliders, React Hook Form validation messages

---

## 7. Accessibility Standards

- Semantic HTML landmarks (`<nav>`, `<aside>`, `<main>`, `<header>`, `<button>`)
- Visible keyboard `:focus-visible` outlines using `--color-primary`
- Accessible `aria-label` attributes on icon-only controls
- Color is never the sole indicator of status (every badge combines color + text label)
