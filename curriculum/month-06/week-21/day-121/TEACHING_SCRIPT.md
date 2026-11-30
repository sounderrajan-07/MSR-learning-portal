# Teaching Script — Day 121: Capstone Track Selection, SRS & Wireframe Planning

## Opening Hook (5 min)
"Today on Day 121, we master **Capstone Track Selection, SRS & Wireframe Planning** — Kick off P20 Capstone: select a real-world SaaS/marketplace/LMS track, write a Software Requirements Specification (SRS) with user stories & acceptance criteria, and sketch key UI wireframes."

## Concept Walkthrough
- Define clear MVP scope (Must-Have vs Nice-to-Have) before writing code.
- Write concrete User Stories with testable Acceptance Criteria.
- Sketch low-fidelity wireframes for Landing, Auth, Dashboard, and Core CRUD screens.
- Identify all user roles (e.g. Student/Customer, Mentor/Seller, Admin) upfront.

## Live Coding Walkthrough
### Program 1: User Story & Acceptance Criteria Template
```markdown
### Story: Course Enrollment
- **As a** Student, **I want** to enroll in a course, **so that** I can access daily lessons.
- **Acceptance Criteria:**
  1. Authenticated POST /enrollments returns 201.
  2. Duplicate enrollment is idempotent or prevented.
  3. Dashboard shows newly enrolled course immediately.
```
- **Expected Output:** `Clear, testable feature specification.`
- **Explanation:** Bridges product requirements and backend/frontend tasks.

### Program 2: MVP Scope Matrix
```javascript
const mvp = { mustHave: ['Auth+RBAC', 'Core CRUD', 'Search/Filter', 'Deploy'], niceToHave: ['Dark mode', 'CSV export'] };
console.log('MVP Core Count:', mvp.mustHave.length);
```
- **Expected Output:** `MVP Core Count: 4`
- **Explanation:** Prevents scope creep during 3-week capstone sprints.
