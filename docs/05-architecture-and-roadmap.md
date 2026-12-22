# 05 — Technical Architecture & Roadmap

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  

---

## 1. Architecture Overview

CareerNest is built as a modular **React + Vite** single-page application using a clean separation between UI components, state orchestration, domain utilities, and persistence.

```text
CareerNest/
├── docs/                       # Product research, personas, IA, design system, portfolio
├── public/                     # Static assets & favicon
├── src/
│   ├── components/             # Reusable UI primitives & layout shell
│   │   ├── layout/             # AppShell, Sidebar, TopBar
│   │   └── ui/                 # Modal, StatCard, StatusBadge, EmptyState, Toast
│   ├── context/                # CareerContext (app state + theme + actions)
│   ├── data/                   # Realistic sample seed data
│   ├── pages/                  # Route-level pages (8 views)
│   ├── services/               # storageService.js & careerService.js (Data Access Layer)
│   ├── styles/                 # tokens.css, global.css, components.css
│   ├── utils/                  # date helpers, CSV export, readiness score calculator
│   ├── App.jsx                 # Router configuration
│   └── main.jsx                # React root & providers
├── eslint.config.js
├── index.html
├── package.json
└── README.md
```

---

## 2. Clean Data-Access Architecture (Backend-Ready)

Instead of calling `localStorage` directly inside React components, all reads and writes pass through:

1. **`src/services/storageService.js`** — Low-level safe JSON serialization, key namespacing (`careernest_v1_*`), and error handling.
2. **`src/services/careerService.js`** — Domain repository exposing clean CRUD operations (`getWorkspace`, `saveWorkspace`, `resetWorkspace`, `exportWorkspaceJSON`, `importWorkspaceJSON`).
3. **`src/context/CareerContext.jsx`** — Single React Context that hydrates from `careerService`, derives live metrics (readiness score, active counts, weekly hours), and persists updates automatically.

**Future Backend Migration:** Swapping LocalStorage for a REST/GraphQL API (e.g., Node/Express + PostgreSQL or Supabase) only requires replacing the implementation inside `careerService.js` without rewriting UI pages.

---

## 3. Product Roadmap

- **v1.0 (Current Portfolio Release):**
  - Complete UX research, personas, journey map, IA, and design system
  - Full client-side workspace with LocalStorage persistence
  - Dashboard, Internship Tracker (List + Kanban + CSV), Skill Development, Learning Planner, Career Progress, Profile, Settings, Light/Dark mode, JSON import/export
- **v1.1 (Planned):**
  - Drag-and-drop card reordering on Kanban board
  - Keyboard command palette (`Ctrl/Cmd + K`)
  - Printable PDF career readiness report
- **v2.0 (Commercial SaaS Vision):**
  - Cloud sync with user authentication
  - Browser extension to clip internships from LinkedIn/Internshala in 1 click
  - AI resume-to-JD skill gap analyzer
  - College placement cell mentor dashboard
