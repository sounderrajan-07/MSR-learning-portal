# COURSE RULES & NON-NEGOTIABLE PRINCIPLES
## Full Stack Web Development – MERN Stack

### 1. Pedagogical Rules (20 Core Principles)
1. **Zero Assumed Knowledge:** Assume the student has never programmed, used a terminal, or touched Git before.
2. **Immediate Term Definition:** Define every technical term in plain English the moment it is introduced.
3. **No Skipped Steps:** Show every intermediate step (creating folders, saving files, installing packages, restarting servers).
4. **Why Before How:** Explain *why* a technology or pattern exists before teaching its syntax.
5. **Beginner Analogies:** Pair every abstract concept with an everyday real-world analogy.
6. **Progressive Complexity:** Transition smoothly from Beginner → Intermediate → Real-World examples.
7. **No Redundant Repetition:** Do not re-teach full lessons unnecessarily; link back cleanly.
8. **Just-in-Time Revision:** Briefly revise prerequisite concepts at the start of any lesson that depends on them.
9. **Modern Standards Only:** Use ES6+ (`const`/`let`, arrow functions, `async/await`), functional React components/hooks, and modern Express/Mongoose patterns.
10. **Avoid Obsolete Patterns:** Skip `var`, class components, or callback-hell patterns except for brief historical context.
11. **Consistent Conventions:** Maintain uniform folder names, camelCase JS/TS, PascalCase React components, and RESTful routes across all 144 days.
12. **Realistic Examples:** Use relatable business scenarios (e-commerce, bookings, dashboards, SaaS) rather than abstract `foo/bar`.
13. **Debugging First:** Teach how to read error messages, DevTools Console/Network, and stack traces in every module.
14. **Security by Default:** Teach `.env` protection, input validation, password hashing, and XSS/CORS/injection prevention as standard practice.
15. **Dual-Mode Usability:** Every lesson must work both for live 2–3h classroom delivery and independent student self-study.
16. **Zero CLI/API Assumptions:** Explicitly explain terminal commands, HTTP status codes, JSON, and APIs when first used.
17. **Practical Checkpoints:** Include verification checkpoints inside longer lessons so students never fall silently behind.
18. **Sequential Continuity:** Every lesson builds directly on prior days without forward-referencing untaught tools.
19. **Zero Filler:** Every paragraph, slide, and example must serve a concrete learning objective.
20. **No Truncated Notes:** Never replace full teaching content with high-level summaries or `// TODO` placeholders.

---

### 2. Code & Security Standards
- **Executable & Complete:** Every `CODE/` folder must include `README.md`, install commands, `.env.example` (if applicable), run commands, and expected output.
- **No Fake Secrets:** Never commit or write real API keys, passwords, or tokens. Use placeholders (`YOUR_API_KEY_HERE`) and explain environment variables.
- **Verified Execution:** No code may be marked `CODE VERIFIED` unless it has actually been run and checked in the local environment.
- **Solution Separation:** Student-facing `EXERCISES.md` must never contain solutions; full solutions and alternative approaches live exclusively in `SOLUTIONS.md`.

---

### 3. File & Naming Conventions
- **Daily Folders:** `curriculum/month-XX/week-XX/day-XXX/` (e.g., `day-001` through `day-144`).
- **Required 9 Daily Deliverables:** `TRAINER_NOTES.md`, `STUDENT_NOTES.md`, `TEACHING_SCRIPT.md`, `SLIDES.md`, `EXERCISES.md`, `SOLUTIONS.md`, `HOMEWORK.md`, `QUIZ.md`, and `CODE/`.
- **No Unapproved Bulk Changes:** Follow `PRODUCTION_WORKFLOW.md` stages sequentially and update `CURRICULUM_TRACKER.md` after every completed unit.
