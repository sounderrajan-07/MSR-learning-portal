# Trainer Notes — Day 42: Mini Project Lab: Interactive Expense Tracker

**Schedule:** Month 2 • Week 7 • Day 42 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P06: an Interactive Expense Tracker in React featuring controlled add-expense form, category filter, derived totals, delete actions, and localStorage persistence via useEffect.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Always convert numeric form inputs with Number() before storing or summing.
- Derive category totals and overall spend with reduce() during render.
- Sync expenses to localStorage inside a useEffect watching [expenses].
- Lazy-initialize useState(() => loadFromStorage()) so storage is read only once.

## Live Demo Code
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
