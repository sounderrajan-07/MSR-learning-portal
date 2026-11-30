# Trainer Notes — Day 18: Mini Project Lab: Calculator & Number Guessing Game

**Schedule:** Month 1 • Week 3 • Day 18 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Integrate functions, loops, conditionals, input validation, and Math.random() to build two interactive Month 1 Week 3 mini-projects: a Modular Calculator and a Number Guessing Game.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Break mini-projects into small pure functions (calculate, validateInput, checkGuess).
- Always guard against division by zero and NaN user inputs.
- Math.floor(Math.random() * max) + 1 generates uniform integers from 1 to max.
- Track attempt counts and game state cleanly in dedicated variables.

## Live Demo Code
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
