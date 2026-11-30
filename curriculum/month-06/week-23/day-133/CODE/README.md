# Day 133 Code Demos — Automated Testing & Edge-Case Bug Hunting

### Program 1: Edge-Case Test Matrix
```javascript
const edgeCases = ['Empty string input', 'Duplicate email 409/400', 'Expired JWT 401', 'Wrong role 403', 'Missing ID 404'];
console.log('Edge cases covered:', edgeCases.length);
```
- **Expected Output:** `Edge cases covered: 5`
- **Explanation:** Systematic checklist for backend & frontend QA.

### Program 2: Double-Click Guard Helper
```javascript
let inFlight = false;
async function submitOnce(fn) {
  if (inFlight) return;
  inFlight = true;
  try { return await fn(); } finally { inFlight = false; }
}
console.log(typeof submitOnce);
```
- **Expected Output:** `function`
- **Explanation:** Prevents duplicate mutations from rapid clicks.
