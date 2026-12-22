# 01 — Product Research & UX Strategy

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  
> **Program:** Auspify Technologies UI/UX Development Internship — Task 6 (Advanced)  
> **Author:** Bhumika Sood (`@bhumikasood05`)  
> **Research Date:** December 22, 2026  

---

## 1. Research Transparency Note

> **Methodology Disclosure:** This document combines **desk research** on publicly available competitor platforms (cited below) with **structured UX assumptions and hypothetical research scenarios** based on common undergraduate and fresher career-preparation workflows. **No live user interviews, surveys, or fabricated statistical findings are claimed here.** Any quantitative figures cited are strictly drawn from official published product pages (such as pricing tiers). Before commercial launch, all assumptions marked below should be validated through moderated interviews and usability testing with real students.

---

## 2. Research Objectives

1. Understand how college students and fresh graduates currently track internship and entry-level job applications across multiple platforms.
2. Identify friction points in balancing technical skill development, daily learning schedules, and placement preparation.
3. Evaluate existing tools used by students (job portals, generic productivity apps, Kanban boards) to surface unmet product gaps.
4. Define clear product opportunities and an MVP feature set for **CareerNest** that unifies discovery tracking, upskilling, and career readiness in one calm, student-friendly interface.

---

## 3. Research Questions

1. Where do students record internship applications, deadlines, recruiter contacts, and interview notes today?
2. What causes missed application deadlines or neglected follow-ups during peak campus placement season?
3. How do students connect the skills demanded by target roles to their weekly learning plan?
4. Why do students abandon general-purpose tools (spreadsheets, blank workspace docs) mid-semester?
5. What single "at-a-glance" view gives a student confidence that their career preparation is actually progressing?

---

## 4. Target Audience

- **Primary:** 2nd–4th year undergraduate students (B.Tech, BCA, B.Sc CS, Design, and allied fields) actively preparing for summer internships and campus placements.
- **Secondary:** Fresh graduates (0–1 year experience) upskilling independently while applying to entry-level roles.
- **Tertiary (Future Phase):** College placement cells, career mentors, and bootcamp cohorts seeking structured progress visibility.

---

## 5. Research Methodology

| Method | Status | Purpose |
| :--- | :--- | :--- |
| **Desk Research & Competitor Audit** | Completed (Dec 22, 2026) | Evaluated LinkedIn, Internshala, Notion, and Trello across positioning, features, UX, pricing, and gaps. |
| **Domain Workflow Synthesis** | Completed (Hypothesis-driven) | Mapped end-to-end internship hunting, upskilling, and placement readiness workflows. |
| **Proposed Validation Plan (Next Step)** | Planned | 8–12 semi-structured student interviews (20–30 min each) + 5-participant moderated usability test on the interactive prototype. |

---

## 6. Hypothesized User Pain Points

*(Labeled clearly as assumptions to be validated in live user research)*

1. **Tool Fragmentation:** Students juggle LinkedIn/Internshala for listings, Google Sheets/Notion for tracking, YouTube/Udemy for courses, Google Calendar for deadlines, and separate docs for interview notes.
2. **Spreadsheet Fatigue:** Manually maintained trackers break down quickly on mobile, lack visual pipeline states, and offer no built-in deadline countdowns or progress analytics.
3. **Disconnected Upskilling:** Learning happens in isolation from actual job targets — students collect tutorials without seeing whether those skills close gaps for the roles they are applying to.
4. **Deadline Anxiety:** Peak hiring seasons bring overlapping online assessments, coding rounds, resume tweaks, and academic exams, leading to missed follow-ups.
5. **Invisible Progress:** Because career prep produces delayed outcomes (rejections, silence, weeks of waiting), students feel stuck even when they are consistently learning and applying.

---

## 7. Core User Needs

- A **single workspace** that connects applications, deadlines, skills, and weekly study habits.
- **Low-friction capture** so saving a new internship or updating its status takes seconds on desktop or mobile.
- **Visual clarity** (both Kanban and structured Table/List views) without forcing users to design a database from scratch.
- **Actionable readiness feedback** showing consistency, skill mastery, and application momentum — not just raw counts.
- **Privacy-first, accessible starter experience** that works immediately without a steep learning curve or mandatory paid subscription.

---

## 8. Key Insights & Product Opportunities

| Assumption / Insight | Product Opportunity in CareerNest |
| :--- | :--- |
| Students stop using blank workspaces because setup takes too long. | Ship **opinionated, ready-to-use workflows** (pre-configured stages, skill categories, and realistic sample data). |
| Job portals focus on *applying*, not on *managing the rest of the career journey*. | Treat CareerNest as the **student's personal career command center** complementing LinkedIn and Internshala. |
| Long periods of application silence erode motivation. | Pair pipeline metrics with **input-based progress** (weekly study hours, skill milestones, readiness checklist). |
| Switching between Kanban and structured lists matters at different stages. | Provide a **dual-view Internship Tracker** (Board for flow, Table for bulk scanning/deadlines). |

---

## 9. Competitor Analysis

*External product data researched on **December 22, 2026**.*

| Dimension | **LinkedIn** | **Internshala** | **Notion** | **Trello** | **CareerNest (Proposed)** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Positioning** | Professional networking, job marketplace, and recruiter ecosystem | India-focused internship, fresher job, and training marketplace | All-in-one customizable workspace and note/database platform | Visual Kanban task and project management tool | Dedicated student career, internship, skill, and learning workspace |
| **Core Features** | Job search, Easy Apply, Top Choice/AI fit insights, InMail, LinkedIn Learning (Premium) | Internship/fresher listings, stipend filters, ATS resume builder, short-term trainings | Relational databases, custom templates, Kanban/table views, docs, calendars | Kanban boards, cards, checklists, due dates, labels, attachments | Integrated Internship Tracker (Board + List), Skill Tracker, Weekly Learning Planner, Career Progress & Readiness Analytics |
| **Pricing Baseline** | Free basic; Premium Career around \$39.99/mo billed monthly (annual/regional variants apply) | Free for students to apply; paid certification trainings | Free individual plan; Plus \$10/seat/mo (annual) | Free (up to 10 boards); Standard \$5/user/mo; Premium \$10/user/mo (annual) | Free student-first prototype (LocalStorage, zero lock-in) |
| **Navigation** | Multi-tab social feed + Jobs + Messaging + Notifications | Search/filter catalog + Trainings + Applications tab | Sidebar tree of custom pages & nested databases | Workspace → Boards → Lists → Cards | Focused 7-item sidebar: Dashboard, Internships, Skills, Planner, Progress, Profile, Settings |
| **UX Strengths** | Huge opportunity network, instant credibility, recruiter visibility | Beginner-friendly, India-centric stipend/remote filters, low barrier to apply | Extreme flexibility; deep customization for power users | Very fast drag/column mental model; effortless visual status | Purpose-built for students; zero setup; connects applications *with* skills & study schedules |
| **Limitations** | Social feed noise; weak cross-platform tracking for *off-LinkedIn* apps; costly Premium tier | Only tracks on-platform applications; no holistic skill-roadmap or weekly planner | Blank-canvas overwhelm; steep setup time; requires manual formula/template work | Calendar/table/timeline & custom fields gated to paid plans; no career analytics | Requires manual entry (or future browser extension/API) for listings; no built-in job board yet |
| **Opportunity for CareerNest** | Complement LinkedIn by tracking *all* channels in one place | Track campus drives, referrals, and Internshala/LinkedIn apps together | Deliver Notion-level calm with zero template configuration | Offer free List + Board + Calendar/Planner + Readiness metrics in one student-tuned UX | Become the calm, zero-friction daily OS for student career growth |

### How CareerNest Differentiates Itself

1. **Purpose-Built Over General-Purpose:** Unlike Notion or Trello, students do not spend a weekend building databases or buying templates. Every screen speaks the vocabulary of campus placements and internships.
2. **Platform-Agnostic Command Center:** Unlike LinkedIn or Internshala, CareerNest tracks opportunities from *every* source — campus placement portals, referrals, company career sites, LinkedIn, and Internshala.
3. **Closed-Loop Growth Model:** CareerNest links **where you are applying** (Internship Tracker) with **what you are learning** (Skill Development & Learning Planner) and **how ready you are** (Career Progress).

---

## 10. External Citations & Sources

All external product information was accessed on **December 22, 2026**:

1. **LinkedIn Premium Career & Talent Solutions:** [linkedin.com/premium/products](https://www.linkedin.com/premium/products/) (LinkedIn official site) — Feature overview (Top Choice Jobs, InMail, LinkedIn Learning) and pricing tiers.
2. **Internshala Platform:** [internshala.com](https://internshala.com/) (Internshala official site) — Student internship categories, ATS resume builder, trainings, and fresher jobs overview.
3. **Notion Pricing & Job Application Tracker Templates:** [notion.com/pricing](https://www.notion.com/pricing) and [notion.com/templates](https://www.notion.com/templates) — Free vs. Plus plan pricing and template gallery capabilities.
4. **Trello Pricing & Features:** [trello.com/pricing](https://trello.com/pricing) — Free, Standard (\$5/mo annual), and Premium (\$10/mo annual) tiers, board limits, Custom Fields, and Calendar/Table/Timeline views.
