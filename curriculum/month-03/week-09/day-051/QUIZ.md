# Quiz — Day 51: Lightweight Global State with Zustand

**Q1.** Does Zustand require wrapping <App /> in a <Provider>?
   A) Yes
   B) No
   C) Only in Next.js
   D) Only with TypeScript

**Q2.** Why pass a selector s => s.count to a Zustand hook?
   A) Reduces unnecessary re-renders
   B) Required syntax
   C) Encrypts state
   D) Saves to SQL

**Q3.** Which function inside create((set, get) => ...) updates state?
   A) dispatch
   B) set
   C) commit
   D) emit

**Q4.** Which Zustand middleware saves state to localStorage?
   A) devtools
   B) persist
   C) immer
   D) thunk

**Q5.** When is Zustand preferred over Context API?
   A) Frequent global state updates across many components
   B) Static constants
   C) CSS themes only
   D) HTML forms

---
## Answer Key
- **Q1:** B (No)
- **Q2:** A (Reduces unnecessary re-renders)
- **Q3:** B (set)
- **Q4:** B (persist)
- **Q5:** A (Frequent global state updates across many components)
