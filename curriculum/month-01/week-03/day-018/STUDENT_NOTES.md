# Day 18: Mini Project Lab: Calculator & Number Guessing Game

**Schedule:** Month 1 • Week 3 • Day 18 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Integrate functions, loops, conditionals, input validation, and Math.random() to build two interactive Month 1 Week 3 mini-projects: a Modular Calculator and a Number Guessing Game.

## 2. Key Takeaways
- Break mini-projects into small pure functions (calculate, validateInput, checkGuess).
- Always guard against division by zero and NaN user inputs.
- Math.floor(Math.random() * max) + 1 generates uniform integers from 1 to max.
- Track attempt counts and game state cleanly in dedicated variables.

## 3. Hands-On Practice Programs
### Program 1: Safe Calculator Engine
```javascript
function calculate(a, op, b) {
  if (op === '+') return a + b;
  if (op === '-') return a - b;
  if (op === '*') return a * b;
  if (op === '/') return b === 0 ? 'Cannot divide by 0' : a / b;
  return 'Unknown operator';
}
console.log(calculate(12, '*', 4), calculate(10, '/', 0));
```
- **Expected Output:** `48 Cannot divide by 0`
- **Explanation:** Handles all four arithmetic operations plus division-by-zero safety.

### Program 2: Number Guessing Evaluator
```javascript
function evaluateGuess(secret, guess) {
  if (Number.isNaN(guess)) return 'Invalid number';
  if (guess === secret) return 'Correct!';
  return guess > secret ? 'Too High' : 'Too Low';
}
console.log(evaluateGuess(42, 30), evaluateGuess(42, 42));
```
- **Expected Output:** `Too Low Correct!`
- **Explanation:** Pure guess-checking helper ready to wire into a DOM or prompt loop.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P02 & P03): Calculator & Guessing Game
- **P02 — Modular Calculator:** `add`, `subtract`, `multiply`, `divide` functions உருவாக்கி, division-by-zero error-ஐத் தடுக்கவும்.
- **P03 — Number Guessing Game:** `Math.floor(Math.random() * 100) + 1` மூலம் 1–100 ரகசிய எண்ணை உருவாக்கி, `Too High` / `Too Low` / `Correct!` என வழிகாட்டவும்.
- **Input Validation:** பயனர் `NaN` அல்லது தவறான input கொடுத்தால் `Number.isNaN(num)` மூலம் சரிபார்க்கவும்.
