# Solutions — Day 13: Intro to JS, Variables (let/const), Data Types & Console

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
