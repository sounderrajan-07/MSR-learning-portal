# Solutions — Day 28: Sync vs Async JS, Callbacks & Promises

### Program 1: Wrapping setTimeout in a Promise
```javascript
const delay = (ms) => new Promise((resolve) => setTimeout(() => resolve(`Done in ${ms}ms`), ms));
delay(50).then((msg) => console.log(msg));
```
- **Expected Output:** `Done in 50ms`
- **Explanation:** Creates a reusable Promise-based delay helper.

### Program 2: Parallel Execution with Promise.all
```javascript
Promise.all([Promise.resolve('Users'), Promise.resolve('Courses')])
  .then(([u, c]) => console.log('Loaded:', u, '&', c));
```
- **Expected Output:** `Loaded: Users & Courses`
- **Explanation:** Fetches independent resources concurrently.
