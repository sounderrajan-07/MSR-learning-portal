# Trainer Notes — Day 138: Capstone Final Presentation & Rubric Evaluation

**Schedule:** Month 6 • Week 23 • Day 138 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Present your live deployed Capstone project against the production rubric: Architecture (20%), Auth & Security (20%), Core Functionality (25%), UI/UX & Responsiveness (15%), Testing & Docs (20%).
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Demonstrate live production URL, role flows, error handling, and automated test results.
- Be ready to explain trade-offs (SQL vs NoSQL, Context vs Zustand, CSR vs SSR).
- Highlight challenges solved during debugging (CORS, deployment, schema design).
- Incorporate mentor feedback into final polish commits.

## Live Demo Code
### Program 1: Capstone Evaluation Rubric Calculator
```javascript
const rubric = { architecture: 20, security: 20, functionality: 25, uiux: 15, testingDocs: 20 };
const maxScore = Object.values(rubric).reduce((a, b) => a + b, 0);
console.log('Total Rubric Points:', maxScore);
```
- **Expected Output:** `Total Rubric Points: 100`
- **Explanation:** Balanced 100-point full-stack grading rubric.

### Program 2: Trade-off Talking Points
```javascript
const tradeoffs = ['JWT 15m + Refresh 7d vs Long-lived JWT', 'Server-side price calc vs Client calc', 'Prisma/SQL vs Mongoose'];
console.log(tradeoffs);
```
- **Expected Output:** `Prepares concise architectural defense for Q&A.`
- **Explanation:** Interviewers love hearing why you chose a pattern.
