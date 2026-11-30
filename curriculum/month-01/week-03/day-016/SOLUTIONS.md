# Solutions — Day 16: Functions, Parameters, Return Values & Scope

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
