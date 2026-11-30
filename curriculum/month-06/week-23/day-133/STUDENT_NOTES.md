# Day 133: Automated Testing & Edge-Case Bug Hunting

**Schedule:** Month 6 • Week 23 • Day 133 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Write automated Vitest/Supertest + React Testing Library tests for Capstone critical paths and hunt edge-case bugs (empty inputs, expired tokens, race conditions, 404 IDs).

## 2. Key Takeaways
- Cover critical revenue/auth/CRUD paths with automated integration tests first.
- Explicitly test negative cases: invalid payloads (400), missing auth (401), wrong role (403).
- Verify edge cases like empty lists, long strings, special characters, and double-clicks.
- Ensure all tests pass in CI before production deployment.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Sprint 3: Automated Testing & Bug Hunting
- **Critical Path Tests:** Auth Login (valid + invalid), Protected route 401, Role 403, Core Create/List, Frontend component render & click!
- **Edge Cases:** Duplicate email signup, 0 items, rapid double-click submit.
