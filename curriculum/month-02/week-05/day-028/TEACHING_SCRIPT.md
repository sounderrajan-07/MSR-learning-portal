# Teaching Script — Day 28: Sync vs Async JS, Callbacks & Promises

## Opening Hook (5 min)
"Today on Day 28, we master **Sync vs Async JS, Callbacks & Promises** — Understand single-threaded execution, the Event Loop & microtask queue, callback hell, and how Promises (pending, fulfilled, rejected) + Promise.all() tame async flows."

## Concept Walkthrough
- JavaScript executes synchronous code on the Call Stack and schedules async callbacks via the Event Loop.
- Promises have three states: pending, fulfilled, and rejected.
- Microtasks (.then / await) run before macrotasks (setTimeout) after the call stack clears.
- Promise.all() runs independent promises concurrently and rejects if any one fails.

## Live Coding Walkthrough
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
