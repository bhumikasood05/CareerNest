# 04 — Branding & Design System (v3 Final)

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  
> **Design Direction:** Warm Editorial SaaS · Minimal · Tactile · Student-Friendly  
> **Inspired by:** Linear, Cal.com, Notion & modern design-led product studios

---

## 1. Brand Personality

| Trait | Meaning in UI |
| :--- | :--- |
| **Calm & Warm** | Warm alabaster paper canvas with subtle dot-grid texture instead of sterile admin blue. |
| **High-Contrast** | Deep obsidian focal Bento hero cards & active navigation pills anchor visual hierarchy. |
| **Tactile** | Custom range sliders, inner card highlights, smooth hover lifts, and animated SVG Readiness Rings. |
| **Professional** | Commercial-grade SaaS craft including a `Ctrl+K` Command Palette and full Light/Dark parity. |

---

## 2. Color System (WCAG AA Mindful)

### Light Mode Tokens (`:root`)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-bg` | `#F6F4EF` | Primary warm alabaster canvas (with subtle dot-grid texture) |
| `--color-sidebar` | `#EEEBE4` | Architectural warm-stone navigation rail |
| `--color-surface` | `#FFFFFF` | Elevated cards, modals, command palette |
| `--color-border` | `#E5E1D8` | Hairline stone borders & dividers |
| `--color-text` | `#141413` | Deep obsidian headings & primary ink |
| `--color-text-muted` | `#524E48` | Secondary descriptions & labels |
| `--color-text-subtle` | `#78726A` | Metadata, hints, captions |
| `--color-primary` | `#0F5C47` | Signature **Forest Emerald** accent & progress |
| `--color-amber-solid` | `#D96B27` | Signature **Terracotta** highlight & interviews |
| `--color-rose-solid` | `#D93046` | High-priority alerts, overdue deadlines, destructive actions |
| `--color-sky` | `#0369A1` | Applied stage & Backend skill category |
| `--color-violet` | `#5B3FA6` | Assessment stage & Design/UX skill category |

### Dark Mode Tokens (`[data-theme="dark"]`)
Obsidian charcoal canvas (`#10100F`), sidebar (`#141413`), graphite surfaces (`#1A1A18`), hairline borders (`#2C2B27`), luminous mint emerald (`#34D399`), and warm amber (`#FB923C`).

---

## 3. Typography

- **Display / Headings:** `Bricolage Grotesque` (Weights: 600, 700, 800; tight `-0.03em` tracking)
- **Body / UI Controls:** `Inter` (Weights: 400, 500, 600, 700)
- **Tabular KPIs / Shortcuts / Data:** `JetBrains Mono` (Weights: 500, 600)

---

## 4. Signature Components

- **Obsidian Bento Hero:** Dark emerald-lit focal card pairing contextual greeting, primary CTAs, and an animated **SVG Readiness Ring** (`src/components/ui/ReadinessRing.jsx`).
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Instant jump to any route, application, skill, or theme toggle (`src/components/ui/CommandPalette.jsx`).
- **Company Monogram Avatars:** Deterministic gradient initials across Dashboard, List, and Kanban views (`src/components/ui/CompanyAvatar.jsx`).
- **Custom Tactile Sliders:** Styled emerald-ring range sliders replacing native browser inputs on `/skills` (`src/styles/components.css`).
- **Priority Task Cards:** Color-coded left border strips for instant scannability on `/planner`.
- **Responsive Shell:** Fixed desktop sidebar (248px) collapsing to a smooth slide-over drawer on mobile (`<= 900px`).

---

## 5. Accessibility Standards

- Semantic landmarks (`<aside>`, `<nav>`, `<header>`, `<main>`, `<article>`)
- Visible keyboard `:focus-visible` outlines and full `Escape` key modal/palette closing
- `aria-label` attributes on icon buttons, sliders, and switches
- Status badges always pair color with clear text labels
