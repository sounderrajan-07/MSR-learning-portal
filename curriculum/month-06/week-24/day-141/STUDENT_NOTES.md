# Day 141: JavaScript & React Deep-Dive Interview Questions

**Schedule:** Month 6 • Week 24 • Day 141 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Master top frontend interview topics: Closures, Event Loop (microtasks vs macrotasks), `this` binding, Virtual DOM reconciliation, useEffect pitfalls, and React state/performance.

## 2. Key Takeaways
- Explain Event Loop execution order clearly: Call Stack -> Microtasks -> Macrotasks.
- Explain Closures with a practical example (counter, memoize, or debounce).
- Explain why stable unique keys matter in React reconciliation.
- Be ready to trace useEffect dependency bugs and stale closures.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. JS & React Interview Deep-Dive
- **JS Core:** Hoisting & TDZ, Closures, Event Loop order (Sync -> Microtask `Promise` -> Macrotask `setTimeout`), Debounce vs Throttle, Shallow vs Deep Copy.
- **React Core:** Key reconciliation, Controlled vs Uncontrolled, `useEffect` cleanup, `useMemo` vs `useCallback`, Lifting State vs Context.
