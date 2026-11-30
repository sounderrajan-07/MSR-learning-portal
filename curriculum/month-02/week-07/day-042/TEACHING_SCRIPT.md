# Teaching Script — Day 42: Mini Project Lab: Interactive Expense Tracker

## Opening Hook (5 min)
"Today on Day 42, we master **Mini Project Lab: Interactive Expense Tracker** — Build P06: an Interactive Expense Tracker in React featuring controlled add-expense form, category filter, derived totals, delete actions, and localStorage persistence via useEffect."

## Concept Walkthrough
- Always convert numeric form inputs with Number() before storing or summing.
- Derive category totals and overall spend with reduce() during render.
- Sync expenses to localStorage inside a useEffect watching [expenses].
- Lazy-initialize useState(() => loadFromStorage()) so storage is read only once.

## Live Coding Walkthrough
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
