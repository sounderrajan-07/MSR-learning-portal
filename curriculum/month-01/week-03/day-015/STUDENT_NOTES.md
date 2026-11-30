# Day 15: Loops (for, while) & Iteration Patterns

**Schedule:** Month 1 • Week 3 • Day 15 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Automate repetitive tasks using for, while, do...while, and for...of loops, control iteration flow with break and continue, and solve classic accumulator and pattern problems.

## 2. Key Takeaways
- Use for loops when iteration count is known; use while when waiting on a condition.
- for...of iterates cleanly over values of arrays and strings without manual index tracking.
- break exits the loop immediately; continue skips only the current iteration.
- Always ensure loop termination conditions advance to prevent infinite loops.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Loops & Iteration Patterns
- **`for` Loop:** எத்தனை முறை சுழல வேண்டும் என்று தெரிந்தால் `for (let i = 0; i < n; i++)` பயன்படுத்தவும்.
- **`while` Loop:** ஒரு condition true-ஆக இருக்கும் வரை தொடர `while` பயன்படுகிறது (infinite loop ஆகாமல் condition-ஐ update செய்ய வேண்டும்!).
- **`for...of`:** Array அல்லது String-இல் உள்ள ஒவ்வொரு item-ஐயும் எளிதாகப் படிக்கப் பயன்படுகிறது.
- **`break` & `continue`:** `break` loop-ஐ உடனே நிறுத்தும்; `continue` தற்போதைய iteration-ஐ மட்டும் skip செய்து அடுத்ததற்குச் செல்லும்.
