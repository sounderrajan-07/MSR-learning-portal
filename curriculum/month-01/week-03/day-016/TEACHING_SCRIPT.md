# Teaching Script — Day 16: Functions, Parameters, Return Values & Scope

## Opening Hook (5 min)
"Today on Day 16, we master **Functions, Parameters, Return Values & Scope** — Write modular, reusable logic with function declarations, arrow functions, default parameters, return values, lexical scope, and closures."

## Concept Walkthrough
- Functions encapsulate reusable logic; always return values instead of relying on global state.
- Arrow functions provide concise syntax and inherit lexical this from their enclosing scope.
- Default parameters prevent undefined bugs when optional arguments are omitted.
- Block scope (let/const) keeps variables isolated inside if/for blocks and functions.

## Live Coding Walkthrough
### Program 1: Discount Price Arrow Function with Default Tax
```javascript
const calcTotal = (price, discountPct = 10, taxPct = 18) => {
  const afterDiscount = price * (1 - discountPct / 100);
  return Number((afterDiscount * (1 + taxPct / 100)).toFixed(2));
};
console.log(calcTotal(1000), calcTotal(1000, 20));
```
- **Expected Output:** `1062 944`
- **Explanation:** Combines default parameters, arrow functions, and pure numeric return values.

### Program 2: Lexical Scope & Counter Closure
```javascript
function createCounter(start = 0) {
  let count = start;
  return () => ++count;
}
const next = createCounter(10);
console.log(next(), next());
```
- **Expected Output:** `11 12`
- **Explanation:** Inner arrow function retains access to count via closure.
