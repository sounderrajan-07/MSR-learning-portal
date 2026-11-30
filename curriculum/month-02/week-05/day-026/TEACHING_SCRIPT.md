# Teaching Script — Day 26: Functional Array Methods (map, filter, reduce, find)

## Opening Hook (5 min)
"Today on Day 26, we master **Functional Array Methods (map, filter, reduce, find)** — Transform, filter, search, and aggregate data declaratively without mutating source arrays using map(), filter(), find(), some(), every(), and reduce()."

## Concept Walkthrough
- map(), filter(), and reduce() do not mutate the original array.
- Use map() for 1-to-1 transformations and filter() for subset selection.
- find() returns the first matching element (or undefined), stopping early.
- reduce((acc, item) => ..., initialValue) always needs an explicit initial value for safety.

## Live Coding Walkthrough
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
