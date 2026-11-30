# Day 18 Code Demos — Mini Project Lab: Calculator & Number Guessing Game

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
