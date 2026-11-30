# Day 100: Unit & Integration Testing with Jest / Vitest & Supertest

**Schedule:** Month 5 • Week 17 • Day 100 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Write fast unit tests for pure services and HTTP integration tests against Express apps using Vitest/Jest + Supertest without binding a live network port.

## 2. Key Takeaways
- Unit tests verify isolated pure functions; integration tests verify full HTTP route pipelines.
- Supertest tests Express app instances directly without calling app.listen().
- Follow Arrange -> Act -> Assert structure for readable tests.
- Test both happy paths (200/201) and failure/security paths (400, 401, 403, 404).

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Automated Testing (Vitest/Jest & Supertest)
- **Unit Test:** ஒரு pure function-ஐ (எ.கா. `calculateGrade()`) தனியாக test செய்தல்.
- **Integration Test (Supertest):** `request(app).get('/api/v1/health')` மூலம் Express routes, middleware, validation மற்றும் status codes-ஐத் தானியங்கியாகச் சரிபார்த்தல்!
