# Quiz — Day 39: Lifting State Up & Derived State Patterns

**Q1.** Where should shared state between two sibling components live?
   A) In localStorage
   B) In their closest common parent
   C) In window global
   D) In CSS

**Q2.** Should filteredItems be stored in its own useState?
   A) Yes always
   B) No, derive it from items and query during render
   C) Only in Redux
   D) Only with refs

**Q3.** How does a child component update lifted parent state?
   A) Mutates props
   B) Calls a callback function passed via props
   C) Imports parent state
   D) Uses DOM query

**Q4.** What bug does redundant derived state cause?
   A) Stale/out-of-sync UI values
   B) Syntax errors
   C) Network timeout
   D) Broken CSS

**Q5.** What is "single source of truth" in React?
   A) Each piece of state lives in one place
   B) One CSS file
   C) One API route
   D) One HTML tag

---
## Answer Key
- **Q1:** B (In their closest common parent)
- **Q2:** B (No, derive it from items and query during render)
- **Q3:** B (Calls a callback function passed via props)
- **Q4:** A (Stale/out-of-sync UI values)
- **Q5:** A (Each piece of state lives in one place)
