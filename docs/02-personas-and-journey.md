# 02 — User Personas & Journey Mapping

> **Project:** CareerNest — *Your Career. Your Growth. Your Future.*  
> **Note:** Both personas below are **fictional archetypes** synthesized from common student career-preparation patterns. They are designed to guide product design decisions and should be refined after real user interviews.

---

## Persona 1: Aarav Mehta (Campus Internship & Placement Seeker)

| Attribute | Details |
| :--- | :--- |
| **Fictional Status** | Fictional Persona (Archetype: Undergraduate Student) |
| **Age** | 20 |
| **Education** | 3rd Year, B.Tech in Computer Science & Engineering, Tier-2 Indian University |
| **Location** | Pune, Maharashtra |
| **Target Roles** | Frontend Developer Intern, UI/UX Engineering Intern, Software Development Intern |

### Bio
Aarav is juggling fifth-semester coursework, coding club leadership, and the race for a summer internship before placement season ramps up. He applies across LinkedIn, Internshala, college WhatsApp placement groups, and direct company career pages.

### Career Goals
- Secure a paid software/frontend internship with strong mentorship before his final year.
- Stay consistent with DSA practice and build two portfolio-ready React projects.
- Avoid missing online assessment (OA) deadlines hidden inside crowded email threads.

### Motivations
- Wants financial independence and practical industry experience before graduation.
- Feels energized when he can visibly track progress and cross off daily goals.

### Needs
- One unified dashboard showing active applications, upcoming deadlines, and this week's prep tasks.
- Fast status updates (`Saved` → `Applied` → `Assessment` → `Interview` → `Offer`).
- Quick access to company notes, job links, and role expectations during interview prep.

### Frustrations & Pain Points
- Spreadsheets get messy and are painful to update on his phone between lectures.
- Frequently forgets which resume version or link he submitted to a specific company.
- Feels guilty and anxious when he pauses coding for a few days due to college exams.

### Typical Behaviour
- Checks job boards late at night and saves 10–15 tabs to "apply tomorrow."
- Uses Notion templates for a week, then stops updating them once deadlines pile up.
- Studies best in focused 60–90 minute evening blocks with a clear checklist.

---

## Persona 2: Ananya Iyer (Upskilling Fresher & Job Seeker)

| Attribute | Details |
| :--- | :--- |
| **Fictional Status** | Fictional Persona (Archetype: Fresh Graduate) |
| **Age** | 22 |
| **Education** | Recent Graduate, B.Sc. Computer Science / Self-taught UI & Full-Stack Learner |
| **Location** | Bengaluru, Karnataka |
| **Target Roles** | Junior React Developer, Associate Product Designer, Frontend Engineer |

### Bio
Ananya graduated a few months ago without a campus placement offer. She is strengthening her JavaScript, React, SQL, and UX fundamentals through online courses while applying to 8–12 entry-level jobs every week.

### Career Goals
- Close critical skill gaps required by entry-level job descriptions.
- Maintain a sustainable, structured weekly learning schedule without burning out.
- Build a compelling portfolio and track application conversion rates to see what's working.

### Motivations
- Determined to break into a product company where she can learn rapidly.
- Wants to replace vague "study more" intentions with measurable milestones.

### Needs
- A clear **Skill Development** tracker breaking big topics (e.g., React, System Design, UX Research) into concrete milestones and resources.
- A **Learning Planner** that balances deep study blocks with resume/application tasks.
- **Career Progress** analytics that validate effort (study hours, milestones completed, interviews landed) even during slow reply weeks.

### Frustrations & Pain Points
- Falls into "tutorial hell" — bookmarking dozens of playlists without finishing them.
- Feels discouraged when applications go unanswered and has no objective signal of growth.
- Dislikes cluttered, gamified apps filled with distracting social feeds.

### Typical Behaviour
- Plans her week on Sunday evening and adjusts daily tasks every morning.
- Reviews past interviews to identify weak concepts and immediately turns them into study goals.
- Prefers calm, minimalist dark-mode interfaces for long evening study sessions.

---

## User Journey Map

**End-to-End Flow:**  
`Discover CareerNest` → `Sign Up` → `Complete Onboarding` → `Open Dashboard` → `Track Internships` → `Improve Skills` → `Manage Learning Goals` → `Review Career Progress`

| Stage | User Actions | User Thoughts | Emotions | Challenges | Product Opportunities |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Discover** | Finds CareerNest via a portfolio link, peer recommendation, or GitHub README. | *"Is this actually simpler than building a Notion tracker?"* | Curious, slightly skeptical | Tool fatigue from trying multiple productivity apps | Clear value proposition, calm SaaS visual preview, instant "Try with Sample Data" option |
| **2. Sign Up** | Opens the app and chooses to personalize their workspace or explore immediately. | *"I don't want a 10-field signup form or spam emails."* | Cautious | Friction at onboarding causes immediate drop-off | Zero-password local prototype entry; clean welcome flow in under 30 seconds |
| **3. Complete Onboarding** | Enters name, college/degree, target role, and weekly study goal (hours). | *"Nice — it already speaks my language (target roles, study hours)."* | Optimistic | Blank screens feel overwhelming on first load | Pre-seed realistic optional demo data so the user immediately sees value |
| **4. Open Dashboard** | Scans KPI cards, application funnel, weekly hours chart, and upcoming deadlines. | *"Finally I can see my whole career status in one glance."* | Relieved, focused | Information overload if too many metrics compete | Strong visual hierarchy: 4 crisp KPIs, 2 focused charts, 1 deadline list, Quick Actions |
| **5. Track Internships** | Adds a new role, sets deadline & stipend, filters by stage, switches List ↔ Kanban. | *"Moving this card from Applied to Interview feels awesome."* | Motivated, organized | Updating rows on mobile or keeping notes handy | Dual-view tracker, modal form with validation, deadline urgency pills, CSV export |
| **6. Improve Skills** | Opens Skill Development, adds target skills, updates proficiency & ticks milestones. | *"I now know exactly what's left to learn for React interviews."* | Empowered | Generic percentages feel arbitrary | Concrete checklist milestones + resource links + category filter + mastery chart |
| **7. Manage Learning Goals** | Plans weekly study blocks by day & priority, checks off completed tasks. | *"My week feels realistic instead of chaotic."* | Calm, in control | Missed tasks create guilt and clutter | Day filters, priority tags, weekly target progress bar, one-click completion toggle |
| **8. Review Career Progress** | Checks Readiness Score, application velocity, status breakdown, and logs wins. | *"Even without an offer yet, I can see real momentum!"* | Proud, confident | Rejections demotivate students focused only on offers | Blend outcome metrics (interviews/offers) with effort metrics (study hours, milestones) |

### Emotional Curve Summary

```text
High     ▲                             ● Dashboard      ● Review Progress
         │                         ●───╯            ●───╯
Neutral  ┼  ● Discover  ● Onboard                 ● Skills   ● Planner
         │           ╰─╯                         ● Internships
Low      ▼      (skepticism)           (friction risk if blank/complex)
```

---

## Key Design Principles Derived From Personas

1. **Clarity over Clutter:** Every screen highlights *what needs attention today* before showing secondary archives.
2. **Actionable Empty States:** Whenever a user clears data or creates a new filter with no matches, guide them to the next step with a single clear button.
3. **Celebrate Input Progress:** Show readiness, consistency, and milestone completion alongside application outcomes so students stay resilient.
4. **Effortless Dual-Theme Experience:** Support crisp Light Mode for daytime campus use and refined Dark Mode for late-night study sessions.
