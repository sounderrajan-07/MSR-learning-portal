# Trainer Notes — Day 28: Sync vs Async JS, Callbacks & Promises

**Schedule:** Month 2 • Week 5 • Day 28 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Understand single-threaded execution, the Event Loop & microtask queue, callback hell, and how Promises (pending, fulfilled, rejected) + Promise.all() tame async flows.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- JavaScript executes synchronous code on the Call Stack and schedules async callbacks via the Event Loop.
- Promises have three states: pending, fulfilled, and rejected.
- Microtasks (.then / await) run before macrotasks (setTimeout) after the call stack clears.
- Promise.all() runs independent promises concurrently and rejects if any one fails.

## Live Demo Code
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
