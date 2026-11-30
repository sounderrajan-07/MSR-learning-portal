# Day 16: Functions, Parameters, Return Values & Scope

**Schedule:** Month 1 • Week 3 • Day 16 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Write modular, reusable logic with function declarations, arrow functions, default parameters, return values, lexical scope, and closures.

## 2. Key Takeaways
- Functions encapsulate reusable logic; always return values instead of relying on global state.
- Arrow functions provide concise syntax and inherit lexical this from their enclosing scope.
- Default parameters prevent undefined bugs when optional arguments are omitted.
- Block scope (let/const) keeps variables isolated inside if/for blocks and functions.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Functions & Scope
- **Function Declaration vs Arrow Function:** `function add(a, b) { return a + b; }` மற்றும் `const add = (a, b) => a + b;`.
- **Parameters vs Return:** Function உள்ளே அனுப்பும் மதிப்புகள் Parameters; `return` அந்த function-இன் வெளியீட்டைத் தந்து function-ஐ முடிக்கும்.
- **Default Parameters:** `function greet(name = 'Student')` மூலம் argument வராதபோது default மதிப்பு கொடுக்கலாம்.
- **Scope (Global vs Function vs Block):** `let`/`const` `{ }` block-க்குள் மட்டுமே அணுக முடியும்; Global variables-ஐக் குறைவாகப் பயன்படுத்துங்கள்.
