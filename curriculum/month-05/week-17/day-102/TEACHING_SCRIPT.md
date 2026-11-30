# Teaching Script — Day 102: Lab: Adding Redis + Automated Tests to an Express API

## Opening Hook (5 min)
"Today on Day 102, we master **Lab: Adding Redis + Automated Tests to an Express API** — Complete P15 & P16: integrate Redis caching + cache invalidation into an Express API and write an automated Supertest integration test suite covering auth, caching, and CRUD."

## Concept Walkthrough
- Combine Redis Cache-Aside with automatic invalidation on write endpoints.
- Mock or run an in-memory Redis/DB in automated test suites for deterministic CI runs.
- Verify HTTP status codes, JSON shapes, and auth guards in Supertest.
- Measure response time improvement between Cache Miss and Cache Hit.

## Live Coding Walkthrough
### Program 1: Cache Hit Header Diagnostic
```javascript
// res.setHeader('X-Cache', cacheHit ? 'HIT' : 'MISS');
console.log('Setting X-Cache header simplifies verifying Redis hits in tests and DevTools.');
```
- **Expected Output:** `Setting X-Cache header simplifies verifying Redis hits in tests and DevTools.`
- **Explanation:** Makes cache behavior observable in integration tests.

### Program 2: Test Isolation Reset Hook
```javascript
// beforeEach(async () => { await Model.deleteMany({}); });
```
- **Expected Output:** `Ensures each test starts with a clean deterministic state.`
- **Explanation:** Prevents order-dependent flaky tests.
