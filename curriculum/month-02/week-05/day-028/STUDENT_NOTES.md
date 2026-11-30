# Day 28: Sync vs Async JS, Callbacks & Promises

**Schedule:** Month 2 • Week 5 • Day 28 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Understand single-threaded execution, the Event Loop & microtask queue, callback hell, and how Promises (pending, fulfilled, rejected) + Promise.all() tame async flows.

## 2. Key Takeaways
- JavaScript executes synchronous code on the Call Stack and schedules async callbacks via the Event Loop.
- Promises have three states: pending, fulfilled, and rejected.
- Microtasks (.then / await) run before macrotasks (setTimeout) after the call stack clears.
- Promise.all() runs independent promises concurrently and rejects if any one fails.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Sync vs Async JS & Promises
- **Single-Threaded + Event Loop:** JS ஒரு நேரத்தில் ஒரு வேலையே செய்யும்; ஆனால் `setTimeout`, `fetch` போன்றவற்றை Web APIs மூலம் பின்னணியில் முடித்து Callback/Microtask queue வழியாக இயக்கும்.
- **Promise States:** `pending` -> `fulfilled` (`.then()`) அல்லது `rejected` (`.catch()`).
- **`Promise.all([p1, p2])`:** பல async வேலைகளை ஒரே நேரத்தில் (parallel) இயக்கப் பயன்படுகிறது.
