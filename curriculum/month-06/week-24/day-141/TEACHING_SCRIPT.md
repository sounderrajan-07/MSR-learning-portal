# Teaching Script — Day 141: JavaScript & React Deep-Dive Interview Questions

## Opening Hook (5 min)
"Today on Day 141, we master **JavaScript & React Deep-Dive Interview Questions** — Master top frontend interview topics: Closures, Event Loop (microtasks vs macrotasks), `this` binding, Virtual DOM reconciliation, useEffect pitfalls, and React state/performance."

## Concept Walkthrough
- Explain Event Loop execution order clearly: Call Stack -> Microtasks -> Macrotasks.
- Explain Closures with a practical example (counter, memoize, or debounce).
- Explain why stable unique keys matter in React reconciliation.
- Be ready to trace useEffect dependency bugs and stale closures.

## Live Coding Walkthrough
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
