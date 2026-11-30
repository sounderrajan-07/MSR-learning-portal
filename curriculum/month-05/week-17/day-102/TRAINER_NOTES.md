# Trainer Notes — Day 102: Lab: Adding Redis + Automated Tests to an Express API

**Schedule:** Month 5 • Week 17 • Day 102 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Complete P15 & P16: integrate Redis caching + cache invalidation into an Express API and write an automated Supertest integration test suite covering auth, caching, and CRUD.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Combine Redis Cache-Aside with automatic invalidation on write endpoints.
- Mock or run an in-memory Redis/DB in automated test suites for deterministic CI runs.
- Verify HTTP status codes, JSON shapes, and auth guards in Supertest.
- Measure response time improvement between Cache Miss and Cache Hit.

## Live Demo Code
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
