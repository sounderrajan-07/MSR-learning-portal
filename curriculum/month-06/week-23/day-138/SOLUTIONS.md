# Solutions — Day 138: Capstone Final Presentation & Rubric Evaluation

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
