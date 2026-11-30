# Trainer Notes — Day 27: ES Modules (import/export) & Clean Code Organization

**Schedule:** Month 2 • Week 5 • Day 27 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Split growing codebases into focused ES modules using named exports, default exports, barrel files, and <script type="module">.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- A module can have many named exports and at most one default export.
- ES Modules run in strict mode automatically and have module-level scope.
- In browsers, load entry scripts with <script type="module" src="./main.js"></script>.
- Group related helpers into focused files (utils, api, ui) for maintainability.

## Live Demo Code
### Program 1: Named & Default Export Pattern
```javascript
// mathUtils.js
export const PI = 3.14159;
export function area(r) { return Number((PI * r * r).toFixed(2)); }
export default function circumference(r) { return Number((2 * PI * r).toFixed(2)); }
console.log(area(5), circumference(5));
```
- **Expected Output:** `78.54 31.42`
- **Explanation:** Illustrates combining named and default exports in one ES module.

### Program 2: Importing with Aliases
```javascript
// Example ESM import pattern:
// import calcCirc, { area as circleArea } from './mathUtils.js';
const formatted = 'ESM supports alias renaming via as';
console.log(formatted);
```
- **Expected Output:** `ESM supports alias renaming via as`
- **Explanation:** Shows how "as" resolves naming collisions across modules.
