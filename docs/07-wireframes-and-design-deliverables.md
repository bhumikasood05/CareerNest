# 07 — Low-Fidelity Wireframes & High-Fidelity Design Deliverables

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  
> **Program:** Auspify Technologies UI/UX Development Internship — Task 6 (Advanced)  
> **Author:** Bhumika Sood (`@bhumikasood05`)  

This document captures the structural low-fidelity wireframes, screen-level hierarchy specifications, responsive grid adaptation, and Task 6 requirement traceability matrix linking research through the live React prototype.

---

## 1. Low-Fidelity Wireframes (Desktop & Mobile)

### 1.1 Overview Dashboard (`/`)

```text
+---------------+-------------------------------------------------------------------+
| [CN] Career   | Overview  (Your career command center)    [+ Track Role] [☾] [BS] |
| Nest          +-------------------------------------------------------------------+
|               | Welcome back, Bhumika                       [Plan Week] [Pipeline]|
| WORKSPACE     | Target role: Frontend / UI-UX Intern · Readiness 74%              |
| > Overview    |                                                                   |
|   Internships | +-------------+ +-------------+ +-------------+ +---------------+ |
|   Skills      | | Active Apps | | Interviews  | | Avg Mastery | | Study Hours   | |
|   Planner     | |     6       | |      2      | |     76%     | |     6.5h      | |
|   Progress    | +-------------+ +-------------+ +-------------+ +---------------+ |
|               |                                                                   |
| ACCOUNT       | +---------------------------------------+ +---------------------+ |
|   Profile     | | Application Pipeline Breakdown (Bar)  | | Weekly Momentum     | |
|   Settings    | | [Saved][Applied][Assess][Int][Off][R] | | [Mon..Sun Bar]      | |
|               | +---------------------------------------+ | [=====---] 46% goal | |
| Onboarding    |                                           +---------------------+ |
|               | +-------------------------------+ +-----------------------------+ |
|               | | Upcoming Deadlines List       | | This Week's Focus Tasks     | |
|               | | • Postman    [Interview][2d]  | | [x] React machine-coding    | |
|               | | • Auspify    [Interview][3d]  | | [ ] Postman mock notes      | |
|               | +-------------------------------+ +-----------------------------+ |
|               | +---------------------------------------------------------------+ |
|               | | Readiness Score Banner: 74/100         [Explore Analytics ->] | |
|               | +---------------------------------------------------------------+ |
+---------------+-------------------------------------------------------------------+
```

### 1.2 Internship Tracker (`/internships`) — List & Kanban Toggle

```text
+-----------------------------------------------------------------------------------+
| Internship & Job Tracker                        [Export CSV] [+ Add Application]  |
+-----------------------------------------------------------------------------------+
| [🔍 Search company, role, location... ]        [All Modes v]  [ List | Board ]    |
| (All 8) (Saved 1) (Applied 2) (Assessment 1) (Interview 2) (Offer 1) (Rejected 1) |
+-----------------------------------------------------------------------------------+
| LIST VIEW:                                                                        |
| Company & Role       | Stage        | Work Mode | Stipend | Source   | Deadline   |
| Auspify / UI-UX      | [Interview v]| Remote    | ₹15k/mo | Direct   | [In 3d]    |
| Razorpay / Frontend  | [Assess v]   | Hybrid    | ₹45k/mo | LinkedIn | [In 5d]    |
+-----------------------------------------------------------------------------------+
| BOARD VIEW (6 scrollable columns):                                                |
| [Saved] [Applied] [Assessment] [Interview] [Offer] [Rejected]                     |
|  Card    Card      Card         Card        Card    Card                          |
+-----------------------------------------------------------------------------------+
```

### 1.3 Skill Development (`/skills`)

```text
+-----------------------------------------------------------------------------------+
| Skill Development                                                  [+ Add Skill]  |
| (All) (Frontend) (Backend) (CS Fundamentals) (Design & UX) (Career & Soft Skills) |
+-----------------------------------------------------------------------------------+
| +--------------------------------------+ +--------------------------------------+ |
| | [Frontend]                  [↗][✎][🗑]| | [Design & UX]               [↗][✎][🗑]| |
| | React & Hooks                        | | UI/UX & Design Systems               | |
| | Proficiency: 82% / target 95%        | | Proficiency: 88% / target 95%        | |
| | [============---]  (range slider)    | | [=============--]  (range slider)    | |
| | MILESTONES (2/3)                     | | MILESTONES (2/3)                     | |
| | [x] Custom hooks   [ ] Profiling     | | [x] Tokens & WCAG  [ ] Usability test| |
| | [Add a milestone...          ] [Add] | | [Add a milestone...          ] [Add] | |
| +--------------------------------------+ +--------------------------------------+ |
+-----------------------------------------------------------------------------------+
```

### 1.4 Learning Planner (`/planner`)

```text
+-----------------------------------------------------------------------------------+
| Learning Planner                                             [+ Add Study Goal]   |
| [⏱ Weekly Focus Target: 6.5h / 14h completed]   [46% complete] [======--------]   |
| (All)(Mon)(Tue)(Wed)(Thu)(Fri)(Sat)(Sun)                    [All | Pending | Done]|
+-----------------------------------------------------------------------------------+
| [x] Practice 3 React machine-coding prompts         [Mon] 2.5h   [High]  [✎][🗑]  |
| [ ] Prepare Postman mock interview notes            [Thu] 1.5h   [High]  [✎][🗑]  |
+-----------------------------------------------------------------------------------+
```

### 1.5 Mobile Adaptation (`<= 640px`, e.g. `390x844`)

```text
+-------------------------------+
| [≡] Overview      [+] [☾] [BS]|
+-------------------------------+
| Welcome back, Bhumika         |
| [Plan Week]  [Pipeline]       |
|                               |
| +---------------------------+ |
| | Active Apps: 6            | |
| +---------------------------+ |
| | Interviews: 2             | |
| +---------------------------+ |
| | Avg Mastery: 76%          | |
| +---------------------------+ |
| | Study Hours: 6.5h         | |
| +---------------------------+ |
|                               |
| [Charts stack single-column]  |
| [Tables scroll horizontally]  |
| [Kanban scrolls horizontally] |
+-------------------------------+
```

---

## 2. High-Fidelity Design Specifications

| Deliverable | Implemented Artifact |
| :--- | :--- |
| **Color & Theme Tokens (Light + Dark)** | `src/styles/tokens.css` |
| **Global Base & Typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)** | `index.html`, `src/styles/global.css` |
| **Reusable Component Library (Cards, Badges, Modals, Forms, Tables, Kanban, Toggles, Toasts)** | `src/styles/components.css`, `src/components/ui/*` |
| **Persistent Navigation Shell (Desktop Sidebar + Mobile Drawer)** | `src/components/layout/AppShell.jsx`, `Sidebar.jsx`, `TopBar.jsx` |
| **Onboarding Experience** | `src/pages/WelcomePage.jsx` |
| **Interactive High-Fidelity Prototype (All 8 Views)** | Live React + Vite application (`http://localhost:5174/`) |

---

## 3. Task 6 Requirements Verification Matrix

| # | Auspify Task 6 Requirement | Status | Evidence |
| :--- | :--- | :--- | :--- |
| 1 | User Research (objectives, questions, methodology, pain points, needs, insights, honest disclosure) | Complete | `docs/01-product-research.md` |
| 2 | Competitor Analysis (LinkedIn, Internshala, Notion, Trello + citations & dates) | Complete | `docs/01-product-research.md` |
| 3 | Two Detailed Fictional Personas | Complete | `docs/02-personas-and-journey.md` |
| 4 | 8-Stage User Journey Map | Complete | `docs/02-personas-and-journey.md` |
| 5 | Information Architecture & Mermaid Diagrams | Complete | `docs/03-information-architecture.md` |
| 6 | Branding & Design System (Light/Dark SaaS identity) | Complete | `docs/04-design-system.md`, `src/styles/tokens.css` |
| 7 | Low-Fidelity Wireframes & High-Fidelity Deliverables | Complete | `docs/07-wireframes-and-design-deliverables.md` |
| 8 | Responsive Interactive Prototype (React + Vite + Recharts + RHF + LocalStorage) | Complete | `src/pages/*`, `src/services/*` |
| 9 | Clean Data-Access Layer (backend-ready) | Complete | `src/services/storageService.js`, `careerService.js` |
| 10 | Documentation, Git, Portfolio & Resume Kit | Complete | `README.md`, `docs/05-*`, `docs/06-*` |
