# Solutions — Day 27: ES Modules (import/export) & Clean Code Organization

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
