# Trainer Notes — Day 13: Intro to JS, Variables (let/const), Data Types & Console

**Schedule:** Month 1 • Week 3 • Day 13 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** JavaScript brings interactivity to static HTML/CSS pages. Understand primitive types (string, number, boolean, undefined, null), block-scoped let/const declarations, typeof checks, and Chrome DevTools console debugging.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Prefer const by default and use let only when a variable needs reassignment.
- JavaScript has 7 primitive types: string, number, boolean, undefined, null, symbol, bigint.
- typeof null returns "object" (a well-known JS legacy quirk); check === null explicitly.
- Use console.log(), console.warn(), console.error(), and console.table() for fast debugging.

## Live Demo Code
### Program 1: Student Profile Variables & Template Literal
```javascript
const portalName = 'MSR Learning Portal';
let completedDays = 13;
const isEnrolled = true;
completedDays += 1;
console.log(`${portalName} | Day: ${completedDays} | Active: ${isEnrolled}`);
```
- **Expected Output:** `MSR Learning Portal | Day: 14 | Active: true`
- **Explanation:** Demonstrates const vs let reassignment and ES6 template string interpolation.

### Program 2: Inspecting Data Types with typeof
```javascript
const items = ['HTML', 144, true, undefined, null];
for (const item of items) {
  console.log(item, '->', item === null ? 'null' : typeof item);
}
```
- **Expected Output:** `HTML -> string, 144 -> number, true -> boolean, undefined -> undefined, null -> null`
- **Explanation:** Shows typeof inspection and handling the typeof null === "object" quirk.
