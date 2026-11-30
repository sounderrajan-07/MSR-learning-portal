# Quiz — Day 42: Mini Project Lab: Interactive Expense Tracker

**Q1.** Why pass a function () => JSON.parse(...) to useState?
   A) Runs only on initial mount instead of every render
   B) Makes it async
   C) Required for strings
   D) Prevents JSX

**Q2.** What happens if expense.amount stays a string during reduce?
   A) String concatenation instead of addition
   B) Throws error
   C) Rounds to 0
   D) Deletes item

**Q3.** Which hook syncs expenses state to localStorage on change?
   A) useRef
   B) useEffect
   C) useMemo
   D) useId

**Q4.** How do you delete an expense by id immutably?
   A) expenses.splice()
   B) setExpenses(prev => prev.filter(e => e.id !== id))
   C) delete expenses[0]
   D) expenses.pop()

**Q5.** Should filteredExpenses have its own useState?
   A) Yes
   B) No, compute it during render
   C) Only in class components
   D) Only with fetch

---
## Answer Key
- **Q1:** A (Runs only on initial mount instead of every render)
- **Q2:** A (String concatenation instead of addition)
- **Q3:** B (useEffect)
- **Q4:** B (setExpenses(prev => prev.filter(e => e.id !== id)))
- **Q5:** B (No, compute it during render)
