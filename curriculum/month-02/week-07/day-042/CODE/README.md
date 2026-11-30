# Day 42 Code Demos — Mini Project Lab: Interactive Expense Tracker

### Program 1: Lazy-Initialized Persisted Expenses Hook
```jsx
const [expenses, setExpenses] = useState(() => {
  try { return JSON.parse(localStorage.getItem('expenses') || '[]'); } catch { return []; }
});
useEffect(() => {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}, [expenses]);
```
- **Expected Output:** `Restores saved expenses on mount and syncs changes automatically.`
- **Explanation:** Combines lazy useState initializer with useEffect persistence.

### Program 2: Derived Total & Category Filter
```jsx
const visible = category === 'All' ? expenses : expenses.filter(e => e.category === category);
const total = visible.reduce((sum, e) => sum + e.amount, 0);
```
- **Expected Output:** `Computes filtered list and total spend dynamically.`
- **Explanation:** Zero extra state needed for filtering or totals.
