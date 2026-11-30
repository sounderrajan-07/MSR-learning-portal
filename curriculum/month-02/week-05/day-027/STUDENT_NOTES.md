# Day 27: ES Modules (import/export) & Clean Code Organization

**Schedule:** Month 2 • Week 5 • Day 27 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Split growing codebases into focused ES modules using named exports, default exports, barrel files, and <script type="module">.

## 2. Key Takeaways
- A module can have many named exports and at most one default export.
- ES Modules run in strict mode automatically and have module-level scope.
- In browsers, load entry scripts with <script type="module" src="./main.js"></script>.
- Group related helpers into focused files (utils, api, ui) for maintainability.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. ES Modules (`import` / `export`)
- **Named Export:** `export const API_URL = '...';` -> இறக்குமதி செய்ய `import { API_URL } from './config.js';`.
- **Default Export:** ஒரு file-இல் ஒரே ஒரு `export default function App() {}` இருக்கலாம்.
- **நன்மை:** பெரிய code-ஐ `utils/`, `services/`, `components/` எனச் சிறிய files-ஆகப் பிரித்துப் பராமரிக்கலாம்.
