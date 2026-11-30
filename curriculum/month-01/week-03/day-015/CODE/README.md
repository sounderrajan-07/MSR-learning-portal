# Day 15 Code Demos — Loops (for, while) & Iteration Patterns

### Program 1: Sum of Even Numbers (1 to 20)
```javascript
let sum = 0;
for (let i = 1; i <= 20; i++) {
  if (i % 2 !== 0) continue;
  sum += i;
}
console.log('Even Sum:', sum);
```
- **Expected Output:** `Even Sum: 110`
- **Explanation:** Uses continue to skip odd numbers and accumulates even numbers.

### Program 2: Countdown & First Match with break
```javascript
const scores = [45, 62, 88, 95, 70];
for (const s of scores) {
  if (s >= 90) {
    console.log('First Distinction:', s);
    break;
  }
}
```
- **Expected Output:** `First Distinction: 95`
- **Explanation:** Stops iterating immediately once the target threshold is found.
