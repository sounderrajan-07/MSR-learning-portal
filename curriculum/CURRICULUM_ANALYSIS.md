# CURRICULUM ANALYSIS & GAP REPORT
## Full Stack Web Development – MERN Stack (6 Months / 24 Weeks / 144 Teaching Days)

> **Source of Truth Note:** No separate external 24-week syllabus file was attached to the workspace or prompt. Therefore, this analysis and the 144-day breakdown in `CURRICULUM_TRACKER.md` are derived directly from the **ANTIGRAVITY MASTER INSTRUCTION** (Section 1 Technology Stack, Section 8 Assessment Standard, Section 9 Project Difficulty Progression, and Section 10 Capstone Standard). If a custom week-by-week syllabus exists, it can be merged into `CURRICULUM_TRACKER.md` before Stage 2 (Day 1 generation).

---

## 1. Curriculum Structure Overview

- **Total Duration:** 6 Months / 24 Weeks
- **Teaching Cadence:** Monday–Saturday (6 teaching days/week × 24 weeks = **144 Teaching Days**), Sunday reserved for revision, practice, weekly assessment (Weeks 1–24), and doubt clarification.
- **Daily Session:** 2–3 hours (Theory + Demo + Trainer-led coding + Student hands-on + Recap/Quiz).
- **Target Audience:** Absolute Beginners (zero prior programming or CLI/Git experience assumed).

### High-Level Monthly Arc
| Month | Weeks | Days | Core Focus | Milestone Projects |
|---|---|---|---|---|
| **Month 1** | W1–W4 | D1–D24 | Computing basics, VS Code, Git/GitHub, HTML5, CSS3, Responsive Design, Tailwind CSS, JS Fundamentals & DOM | HTML Portfolio, Calculator, Number Guessing Game, LocalStorage Todo App |
| **Month 2** | W5–W8 | D25–D48 | Async JS (Fetch, Promises, Async/Await), ES6+, React Foundations, Hooks, React Router, Tailwind in React | API Weather/Movie App, Expense Tracker, React Movie/Recipe Browser |
| **Month 3** | W9–W12 | D49–D72 | Redux Toolkit, Zustand, React Hook Form + Zod, Node.js, npm, Express.js, REST APIs, MVC, Postman/Swagger | Shopping Cart UI, Node CLI Tool, Express Notes API, Full CRUD REST API |
| **Month 4** | W13–W16 | D73–D96 | MongoDB, MongoDB Atlas, Mongoose, Auth (JWT, bcrypt, RBAC), Security, File Uploads, Full MERN Integration | Blog API, Authentication System, Full MERN E-Commerce Application |
| **Month 5** | W17–W20 | D97–D120 | Redis Caching, Automated Testing, TypeScript Migration, Next.js, Socket.io, Docker, GitHub Actions CI/CD, Cloud Deployment, AI API Integration | Redis Integration, Testing Suite, TS Migration, Next.js Project, Dockerized MERN + CI/CD |
| **Month 6** | W21–W24 | D121–D144 | 3-Sprint Capstone Project, Portfolio & GitHub Polish, System Design & DSA Basics for Interviews, Mock Interviews & Career Readiness | Final Capstone (3 Sprints), Developer Portfolio, Interview Prep |

---

## 2. Identified Syllabus Gaps & Dependencies

1. **Pre-HTML Onboarding Gap (Week 1, Days 1–2):**
   - *Gap:* Beginners cannot jump straight into HTML tags without understanding how the web works (browser, client-server, HTTP, URLs), file systems/extensions, VS Code setup, and Chrome DevTools.
   - *Resolution:* Dedicate **Day 1** to Web Fundamentals, File Management & VS Code Setup, and integrate Chrome DevTools from Week 1 onward.
2. **Git & GitHub Timing Dependency:**
   - *Gap:* If Git/GitHub is delayed until Month 3, students lose version history for Month 1–2 projects and struggle with collaborative workflows later.
   - *Resolution:* Introduce Git basics (`init`, `add`, `commit`, `status`, GitHub push) in **Week 1 / Week 2** so every project from Month 1 onward is version-controlled.
3. **JavaScript Bridge to React (Month 1 → Month 2):**
   - *Gap:* Beginners often struggle in React because they don't deeply understand array methods (`map`, `filter`, `reduce`), destructuring, spread/rest, ES modules, and `async/await`.
   - *Resolution:* Reserve **Week 5** specifically for ES6+ functional JS, Async JS, and Fetch APIs before starting React in **Week 6**.
4. **State Management & Forms Ordering (Month 3):**
   - *Gap:* Teaching both Redux Toolkit and Zustand back-to-back without explaining *when* to use Context vs Zustand vs RTK causes confusion.
   - *Resolution:* Teach React Hook Form + Zod first (form state), then Zustand (lightweight global state), then Redux Toolkit (enterprise slice/async thunk pattern), with a clear comparison matrix.
5. **Security & Validation Placement (Month 3 → Month 4):**
   - *Gap:* Treating security (CORS, Helmet, rate limiting, input sanitization, password hashing, env secrets) as an afterthought leads to insecure Month 3–4 APIs.
   - *Resolution:* Introduce `.env` and input validation in Month 3 Express APIs, and dedicate explicit lessons to Auth, RBAC, and API Security in Month 4.
6. **TypeScript & Next.js Transition (Month 5):**
   - *Gap:* Jumping into Next.js and TypeScript simultaneously overwhelms beginners.
   - *Resolution:* Teach TypeScript fundamentals + migrating an existing React/Express feature first (Week 18), then introduce Next.js (Week 19), followed by Docker/CI/CD/Cloud & AI API integration (Week 20).
7. **Interview & Career Readiness Continuity (Month 6):**
   - *Gap:* Leaving GitHub READMEs, live deployments, and interview explanation practice until the last 2 days.
   - *Resolution:* Embed README + deployment standards into every monthly project, and dedicate Week 24 to portfolio polish, behavioral/technical mock interviews, and freelancing/job-readiness.

---

## 3. Recommended Improvements (Non-Disruptive)

1. **Sunday Cadence Standardization:** Every Sunday includes a 15-question Weekly Assessment + 1-hour structured Doubt & Debugging Clinic.
2. **Debugging-First Labs:** Include at least one "broken code" debugging exercise per week starting Week 2 so students learn to read stack traces, DevTools Network/Console tabs, and Postman responses.
3. **Consistent Project Architecture:** Standardize folder conventions (`client/`, `server/`, `src/controllers`, `src/routes`, `src/models`, `src/middlewares`) from Month 3 onward so students build muscle memory before the Capstone.
4. **AI-Assisted Coding Guardrails:** When teaching AI API integration in Month 5 (and AI study tools throughout), teach students how to verify AI-generated code, protect API keys in `.env`, and avoid blind copy-pasting.
