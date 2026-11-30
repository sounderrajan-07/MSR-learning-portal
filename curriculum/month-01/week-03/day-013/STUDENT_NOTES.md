# Day 13: Intro to JS, Variables (let/const), Data Types & Console

**Schedule:** Month 1 • Week 3 • Day 13 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
JavaScript brings interactivity to static HTML/CSS pages. Understand primitive types (string, number, boolean, undefined, null), block-scoped let/const declarations, typeof checks, and Chrome DevTools console debugging.

## 2. Key Takeaways
- Prefer const by default and use let only when a variable needs reassignment.
- JavaScript has 7 primitive types: string, number, boolean, undefined, null, symbol, bigint.
- typeof null returns "object" (a well-known JS legacy quirk); check === null explicitly.
- Use console.log(), console.warn(), console.error(), and console.table() for fast debugging.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. JavaScript என்றால் என்ன? (Variables & Data Types)
- **Interactivity Engine:** HTML = எலும்புக்கூடு, CSS = தோற்றம், **JavaScript = மூளை & இயக்கம்**.
- **`let` vs `const`:** மாறக்கூடிய மதிப்புகளுக்கு `let` (எ.கா. score, count), மாறாத மதிப்புகளுக்கு `const` (எ.கா. API URL, taxRate) பயன்படுத்தவும். பழைய `var`-ஐத் தவிர்க்கவும்.
- **Primitive Data Types:** `string` ('MSR'), `number` (42, 3.14), `boolean` (true/false), `undefined`, `null`, `bigint`, `symbol`.
- **`typeof` & Console:** `console.log()`, `console.table()`, மற்றும் `typeof value` கொண்டு data type-ஐச் சரிபார்க்கலாம்.
