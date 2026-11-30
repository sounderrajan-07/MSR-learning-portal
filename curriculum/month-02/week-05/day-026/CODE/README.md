# Day 26 Code Demos — Functional Array Methods (map, filter, reduce, find)

### Program 1: Filter Passed Students & Map Names
```javascript
const students = [
  { name: 'Anu', score: 85 },
  { name: 'Bala', score: 42 },
  { name: 'Divya', score: 91 },
];
const passed = students.filter(s => s.score >= 50).map(s => s.name);
console.log(passed);
```
- **Expected Output:** `['Anu', 'Divya']`
- **Explanation:** Chains filter and map declaratively without mutating students.

### Program 2: Cart Total with reduce()
```javascript
const cart = [{ price: 499, qty: 2 }, { price: 299, qty: 1 }];
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
console.log('Total:', total);
```
- **Expected Output:** `Total: 1297`
- **Explanation:** Aggregates line-item totals starting from initial accumulator 0.
