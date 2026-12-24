# CareerNest

> **Your Career. Your Growth. Your Future.**  
> A flagship Student Career & Internship Management Platform built as a complete UI/UX product design case study and responsive React web application.

**Author:** Bhumika Sood ([@bhumikasood05](https://github.com/bhumikasood05))  
**Program:** Auspify Technologies UI/UX Development Internship — Task 6 (Advanced)  
**Date:** December 2026  
**Live Deployment (Vercel):** [careernest-theta.vercel.app](https://careernest-theta.vercel.app)  
**GitHub Repository:** [github.com/bhumikasood05/CareerNest](https://github.com/bhumikasood05/CareerNest)

---

## Overview

Students preparing for internships and campus placements often juggle 4–5 disconnected tools — job portals, spreadsheets, note apps, calendars, and course playlists. **CareerNest** unifies the entire journey inside one calm, structured, commercial-grade SaaS workspace.

---

## Frontend Preview

| Overview Dashboard | Internship Tracker (List & Kanban) |
| :---: | :---: |
| ![CareerNest Overview Dashboard](./docs/screenshots/dashboard.png) | ![CareerNest Internship Tracker](./docs/screenshots/internships.png) |

| Skill Development Hub | Career Progress & Analytics |
| :---: | :---: |
| ![CareerNest Skill Development](./docs/screenshots/skills.png) | ![CareerNest Career Progress](./docs/screenshots/progress.png) |

---

### Core Modules
- **Overview Dashboard** — Live KPI cards, Application Pipeline Breakdown chart, Weekly Study Momentum chart, Upcoming Deadlines, and Focus Tasks.
- **Internship Tracker** — Full CRUD with React Hook Form validation, dual **Table / List** and **Kanban Board** views, search, status/work-mode filters, deadline countdown badges, and **CSV export**.
- **Skill Development** — Categorized skills (`Frontend`, `Backend`, `CS Fundamentals`, `Design & UX`, `Career & Soft Skills`), live proficiency sliders, milestone checklists, and resource links.
- **Learning Planner** — Weekly study schedule with day/status filters, priority badges, completion toggles, and weekly target progress bar.
- **Career Progress** — Holistic Placement Readiness Score (`0–100`), status distribution donut chart, category mastery bar chart, Readiness Checklist, and Career Wins Timeline.
- **Onboarding, Profile & Settings** — Zero-friction setup (`/welcome`), editable profile card with top skills snapshot, **Light / Dark theme toggle**, and **JSON backup export/import/reset**.

---

## Product Research & Documentation

Every phase of the UX & product design workflow is documented in [`docs/`](./docs):

| Document | Contents |
| :--- | :--- |
| [01 — Product Research & Strategy](./docs/01-product-research.md) | Objectives, questions, assumptions (honestly labeled), pain points, cited competitor audit (LinkedIn, Internshala, Notion, Trello) |
| [02 — Personas & Journey Mapping](./docs/02-personas-and-journey.md) | Two fictional student/fresher personas (Aarav & Ananya) and an 8-stage User Journey Map |
| [03 — Information Architecture](./docs/03-information-architecture.md) | Sitemap, navigation structure, user flows, screen hierarchy & Mermaid diagrams |
| [04 — Branding & Design System](./docs/04-design-system.md) | Calm SaaS tokens, Light/Dark palettes, typography scale, spacing, responsive breakpoints, accessibility |
| [05 — Architecture & Roadmap](./docs/05-architecture-and-roadmap.md) | Folder structure, backend-ready repository layer, v1.0 → v2.0 roadmap |
| [06 — Portfolio & Resume Kit](./docs/06-portfolio-and-resume.md) | Resume bullet points, presentation outline, interview talking points, GitHub topics |
| [07 — Wireframes & Design Deliverables](./docs/07-wireframes-and-design-deliverables.md) | Desktop/mobile low-fidelity wireframes, high-fidelity specs & Task 6 traceability matrix |

---

## Tech Stack

- **Frontend:** React 18, Vite 6, JavaScript (ES2024), HTML5, Pure CSS3 Design Tokens
- **Routing:** React Router DOM
- **Icons:** Lucide React
- **Charts:** Recharts
- **Forms:** React Hook Form
- **Persistence:** LocalStorage via a decoupled repository layer (`src/services/careerService.js`) so a REST/GraphQL backend can be swapped in without rewriting UI components
- **Linting:** ESLint

---

## Getting Started Locally

```bash
# Clone the repository
git clone https://github.com/bhumikasood05/CareerNest.git
cd CareerNest

# Install dependencies
npm install

# Run development server
npm run dev

# Lint code
npm run lint

# Build for production
npm run build
```

---

## License

MIT — Designed & engineered by **Bhumika Sood**.
