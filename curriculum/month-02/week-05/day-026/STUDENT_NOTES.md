# Day 26: Functional Array Methods (map, filter, reduce, find)

**Schedule:** Month 2 • Week 5 • Day 26 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Transform, filter, search, and aggregate data declaratively without mutating source arrays using map(), filter(), find(), some(), every(), and reduce().

## 2. Key Takeaways
- map(), filter(), and reduce() do not mutate the original array.
- Use map() for 1-to-1 transformations and filter() for subset selection.
- find() returns the first matching element (or undefined), stopping early.
- reduce((acc, item) => ..., initialValue) always needs an explicit initial value for safety.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Functional Array Methods
- **`map()`:** ஒவ்வொரு item-ஐயும் மாற்றி அதே நீளமுள்ள புதிய array தரும் (React list rendering-இன் அடிப்படை!).
- **`filter()`:** Condition true ஆகும் items-ஐ மட்டும் தேர்ந்தெடுத்து புதிய array தரும்.
- **`find()`:** Condition பொருந்தும் **முதல் item**-ஐ மட்டும் தரும்.
- **`reduce()`:** முழு array-ஐயும் ஒரே value-ஆக (எ.கா. total price) சுருக்கப் பயன்படுகிறது.
