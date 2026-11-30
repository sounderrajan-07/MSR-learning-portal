# Trainer Notes — Day 133: Automated Testing & Edge-Case Bug Hunting

**Schedule:** Month 6 • Week 23 • Day 133 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Write automated Vitest/Supertest + React Testing Library tests for Capstone critical paths and hunt edge-case bugs (empty inputs, expired tokens, race conditions, 404 IDs).
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Cover critical revenue/auth/CRUD paths with automated integration tests first.
- Explicitly test negative cases: invalid payloads (400), missing auth (401), wrong role (403).
- Verify edge cases like empty lists, long strings, special characters, and double-clicks.
- Ensure all tests pass in CI before production deployment.

## Live Demo Code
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
