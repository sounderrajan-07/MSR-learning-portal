# Teaching Script — Day 14: Operators, Expressions & Conditional Logic (if/else, switch)

## Opening Hook (5 min)
"Today on Day 14, we master **Operators, Expressions & Conditional Logic (if/else, switch)** — Master arithmetic, strict equality (=== vs ==), logical operators (&&, ||, !, ??), truthy/falsy coercion, if/else chains, ternary expressions, and switch statements for clean decision branching."

## Concept Walkthrough
- Always prefer strict equality (=== and !==) to avoid implicit type coercion bugs.
- The 6 falsy values in JS are false, 0, "", null, undefined, and NaN.
- Use nullish coalescing (??) when 0 or "" should be treated as valid values.
- Always include break (or return) in switch cases to prevent fall-through.

## Live Coding Walkthrough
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
