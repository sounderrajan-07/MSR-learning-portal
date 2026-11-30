# Solutions — Day 102: Lab: Adding Redis + Automated Tests to an Express API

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
