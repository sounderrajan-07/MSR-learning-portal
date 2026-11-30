# Trainer Notes — Day 15: Loops (for, while) & Iteration Patterns

**Schedule:** Month 1 • Week 3 • Day 15 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Automate repetitive tasks using for, while, do...while, and for...of loops, control iteration flow with break and continue, and solve classic accumulator and pattern problems.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Use for loops when iteration count is known; use while when waiting on a condition.
- for...of iterates cleanly over values of arrays and strings without manual index tracking.
- break exits the loop immediately; continue skips only the current iteration.
- Always ensure loop termination conditions advance to prevent infinite loops.

## Live Demo Code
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
