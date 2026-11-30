# Trainer Notes — Day 121: Capstone Track Selection, SRS & Wireframe Planning

**Schedule:** Month 6 • Week 21 • Day 121 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Kick off P20 Capstone: select a real-world SaaS/marketplace/LMS track, write a Software Requirements Specification (SRS) with user stories & acceptance criteria, and sketch key UI wireframes.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Define clear MVP scope (Must-Have vs Nice-to-Have) before writing code.
- Write concrete User Stories with testable Acceptance Criteria.
- Sketch low-fidelity wireframes for Landing, Auth, Dashboard, and Core CRUD screens.
- Identify all user roles (e.g. Student/Customer, Mentor/Seller, Admin) upfront.

## Live Demo Code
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
