# Day 14 Code Demos — Operators, Expressions & Conditional Logic (if/else, switch)

### Program 1: Grade Calculator with if/else
```javascript
function getGrade(score) {
  if (score >= 90) return 'A+';
  if (score >= 75) return 'A';
  if (score >= 60) return 'B';
  return 'Needs Practice';
}
console.log(getGrade(82), getGrade(55));
```
- **Expected Output:** `A Needs Practice`
- **Explanation:** Uses early-return guard clauses for clean multi-branch grading.

### Program 2: Role Access Switch & Nullish Coalescing
```javascript
const role = 'mentor';
const bonus = 0 ?? 50;
switch (role) {
  case 'admin': console.log('Full Access'); break;
  case 'mentor': console.log('Review Access, Bonus:', bonus); break;
  default: console.log('Student Access');
}
```
- **Expected Output:** `Review Access, Bonus: 0`
- **Explanation:** Demonstrates ?? preserving 0 and switch branching with break.
