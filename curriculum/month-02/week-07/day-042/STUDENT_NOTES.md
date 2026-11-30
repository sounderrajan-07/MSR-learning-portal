# Day 42: Mini Project Lab: Interactive Expense Tracker

**Schedule:** Month 2 • Week 7 • Day 42 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P06: an Interactive Expense Tracker in React featuring controlled add-expense form, category filter, derived totals, delete actions, and localStorage persistence via useEffect.

## 2. Key Takeaways
- Always convert numeric form inputs with Number() before storing or summing.
- Derive category totals and overall spend with reduce() during render.
- Sync expenses to localStorage inside a useEffect watching [expenses].
- Lazy-initialize useState(() => loadFromStorage()) so storage is read only once.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P06): Interactive Expense Tracker
- **Features:** Add expense (title, amount, category), Category filter, Total spent summary (derived state), Delete item, மற்றும் `localStorage` persistence.
- **Immutability:** `Number(amount)` ஆக convert செய்து சேமிக்கவும்; இல்லையென்றால் string concatenation (`'100' + '50' = '10050'`) நடக்கும்!
