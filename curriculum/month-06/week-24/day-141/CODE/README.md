# Day 141 Code Demos — JavaScript & React Deep-Dive Interview Questions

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
