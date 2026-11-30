# Trainer Notes — Day 141: JavaScript & React Deep-Dive Interview Questions

**Schedule:** Month 6 • Week 24 • Day 141 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Master top frontend interview topics: Closures, Event Loop (microtasks vs macrotasks), `this` binding, Virtual DOM reconciliation, useEffect pitfalls, and React state/performance.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Explain Event Loop execution order clearly: Call Stack -> Microtasks -> Macrotasks.
- Explain Closures with a practical example (counter, memoize, or debounce).
- Explain why stable unique keys matter in React reconciliation.
- Be ready to trace useEffect dependency bugs and stale closures.

## Live Demo Code
### Program 1: Classic Event Loop Interview Trace
```javascript
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
// Output: A, D, C, B
```
- **Expected Output:** `A
D
C
B`
- **Explanation:** Sync (A, D) -> Microtask (C) -> Macrotask (B).

### Program 2: Debounce from Scratch (Interview Favorite)
```javascript
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
console.log(typeof debounce);
```
- **Expected Output:** `function`
- **Explanation:** Combines closures, rest args, and clearTimeout.
