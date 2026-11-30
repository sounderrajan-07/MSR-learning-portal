# Teaching Script — Day 100: Unit & Integration Testing with Jest / Vitest & Supertest

## Opening Hook (5 min)
"Today on Day 100, we master **Unit & Integration Testing with Jest / Vitest & Supertest** — Write fast unit tests for pure services and HTTP integration tests against Express apps using Vitest/Jest + Supertest without binding a live network port."

## Concept Walkthrough
- Unit tests verify isolated pure functions; integration tests verify full HTTP route pipelines.
- Supertest tests Express app instances directly without calling app.listen().
- Follow Arrange -> Act -> Assert structure for readable tests.
- Test both happy paths (200/201) and failure/security paths (400, 401, 403, 404).

## Live Coding Walkthrough
### Program 1: Pure Function Unit Test (Node Test Runner)
```javascript
import assert from 'node:assert/strict';
const calcPct = (done, total) => (total === 0 ? 0 : Math.round((done / total) * 100));
assert.equal(calcPct(3, 12), 25);
assert.equal(calcPct(0, 0), 0);
console.log('Unit assertions passed!');
```
- **Expected Output:** `Unit assertions passed!`
- **Explanation:** Verifies normal and zero-division edge cases.

### Program 2: Supertest Express Health Check
```javascript
// import request from 'supertest';
// const res = await request(app).get('/api/v1/health');
// expect(res.status).toBe(200); expect(res.body.success).toBe(true);
```
- **Expected Output:** `Asserts HTTP 200 and JSON payload without binding a port.`
- **Explanation:** Standard Express integration test pattern.
