# Day 14: Operators, Expressions & Conditional Logic (if/else, switch)

**Schedule:** Month 1 • Week 3 • Day 14 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Master arithmetic, strict equality (=== vs ==), logical operators (&&, ||, !, ??), truthy/falsy coercion, if/else chains, ternary expressions, and switch statements for clean decision branching.

## 2. Key Takeaways
- Always prefer strict equality (=== and !==) to avoid implicit type coercion bugs.
- The 6 falsy values in JS are false, 0, "", null, undefined, and NaN.
- Use nullish coalescing (??) when 0 or "" should be treated as valid values.
- Always include break (or return) in switch cases to prevent fall-through.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Operators & Conditional Logic
- **Strict Equality (`===` vs `==`):** எப்போதும் `===` பயன்படுத்தவும். `==` type coercion செய்யும் (`'5' == 5` true ஆகும்), ஆனால் `===` value & type இரண்டையும் சரிபார்க்கும்.
- **Logical Operators:** `&&` (AND), `||` (OR), `!` (NOT), மற்றும் `??` (Nullish Coalescing - `null`/`undefined`-க்கு மட்டும் fallback).
- **Truthy & Falsy:** `false`, `0`, `""`, `null`, `undefined`, `NaN` ஆகிய 6 மதிப்புகள் மட்டுமே falsy; மற்ற அனைத்தும் truthy.
- **`if/else` vs `switch` vs Ternary:** எளிய இரு-வழி முடிவுக்கு `condition ? a : b`, பல fixed cases-க்கு `switch` (மறக்காமல் `break;` சேர்க்கவும்).
