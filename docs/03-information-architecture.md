# 03 — Information Architecture

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  

This document defines the sitemap, navigation structure, user flows, screen hierarchy, and feature relationships that power CareerNest.

---

## 1. Sitemap

```mermaid
flowchart TD
    Root["CareerNest Web App"]
    Root --> Welcome["/welcome — Onboarding Flow"]
    Root --> AppShell["Authenticated / Local App Shell"]

    AppShell --> Dashboard["/ — Overview Dashboard"]
    AppShell --> Internships["/internships — Internship Tracker"]
    AppShell --> Skills["/skills — Skill Development"]
    AppShell --> Planner["/planner — Learning Planner"]
    AppShell --> Progress["/progress — Career Progress"]
    AppShell --> Profile["/profile — Profile"]
    AppShell --> Settings["/settings — Settings"]

    Internships --> List["Table / List View"]
    Internships --> Board["Kanban Board View"]
    Internships --> IntModal["Add / Edit Application Modal"]

    Skills --> SkillGrid["Skill Cards & Category Filter"]
    Skills --> SkillModal["Add / Edit Skill Modal"]
    Skills --> Milestones["Checklist Milestones & Resources"]

    Planner --> WeekView["Weekly Goal List & Day Filter"]
    Planner --> TaskModal["Add / Edit Study Task Modal"]

    Progress --> Readiness["Placement Readiness Score"]
    Progress --> Analytics["Velocity & Status Charts"]
    Progress --> Timeline["Career Milestones Timeline"]

    Settings --> Theme["Light / Dark Theme"]
    Settings --> Goals["Weekly Target Settings"]
    Settings --> DataMgmt["Export / Import / Reset Data"]
```

---

## 2. Navigation Structure

- **Primary Navigation (Persistent Sidebar on Desktop, Slide-over Drawer on Mobile):**
  1. `Overview` (`/`) — Home command center
  2. `Internships` (`/internships`) — Application pipeline
  3. `Skills` (`/skills`) — Technical & soft skill mastery
  4. `Planner` (`/planner`) — Weekly study schedule & tasks
  5. `Progress` (`/progress`) — Readiness score & analytics
- **Secondary Navigation (Bottom Sidebar Group):**
  6. `Profile` (`/profile`) — Academic identity & portfolio links
  7. `Settings` (`/settings`) — Theme, goals, and data management
- **Global Top Bar:**
  - Mobile menu toggle (hidden on desktop)
  - Dynamic page title & contextual breadcrumb/subtitle
  - Quick theme toggle (Light / Dark)
  - Quick `+ Add` shortcut / notification badge for upcoming deadlines
  - User avatar shortcut → `/profile`

---

## 3. Core User Flow

```mermaid
flowchart LR
    Start(["Open CareerNest"]) --> Check{"Onboarded?"}
    Check -- "No" --> Welcome["Complete Onboarding\nor Load Demo Data"]
    Welcome --> Dash["Overview Dashboard"]
    Check -- "Yes" --> Dash

    Dash --> AddApp["Track Internship\n(Saved → Applied → Offer)"]
    Dash --> AddSkill["Update Skill\n& Check Milestones"]
    Dash --> AddTask["Plan Weekly\nLearning Goal"]

    AddApp --> Store[("LocalStorage\nRepository")]
    AddSkill --> Store
    AddTask --> Store

    Store --> Progress["Career Progress\n& Readiness Score"]
    Progress --> Dash
```

---

## 4. Screen Hierarchy & Feature Relationships

```mermaid
flowchart TB
    subgraph DataLayer["Shared State & Persistence (CareerContext + storageService)"]
        Apps["Applications"]
        Skills["Skills & Milestones"]
        Tasks["Learning Tasks"]
        Milestones["Career Wins / Timeline"]
        UserProfile["User Profile & Preferences"]
    end

    Apps --> Dashboard["Overview Dashboard"]
    Skills --> Dashboard
    Tasks --> Dashboard

    Apps --> Tracker["Internship Tracker"]
    Skills --> SkillDev["Skill Development"]
    Tasks --> Planner["Learning Planner"]

    Apps --> CareerProg["Career Progress"]
    Skills --> CareerProg
    Tasks --> CareerProg
    Milestones --> CareerProg

    UserProfile --> Profile["Profile Page"]
    UserProfile --> Settings["Settings Page"]
```

---

## 5. Cross-Feature Relationships

| Source Module | Connected Module | How They Interact |
| :--- | :--- | :--- |
| **Internship Tracker** | Overview Dashboard | Counts active apps, interviews, offers, and surfaces the nearest upcoming deadlines. |
| **Internship Tracker** | Career Progress | Powers the status distribution donut chart, application velocity chart, and readiness score. |
| **Skill Development** | Overview Dashboard | Displays average skill mastery and top skills in progress. |
| **Skill Development** | Profile | Highlights top proficient skills automatically on the user's career profile card. |
| **Skill Development** | Career Progress | Feeds the category mastery bar chart and readiness checklist. |
| **Learning Planner** | Overview Dashboard | Computes weekly completed study hours vs. user's target hours. |
| **Settings** | Entire App | Controls theme (`light` / `dark`), weekly study target, and JSON backup/restore across all modules. |
