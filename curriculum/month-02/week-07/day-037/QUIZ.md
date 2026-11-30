# Quiz — Day 37: useState Hook & Thinking in React State

**Q1.** What does useState(0) return?
   A) A single number
   B) A [state, setState] 2-element array
   C) An object
   D) A Promise

**Q2.** Why avoid tags.push("x"); setTags(tags);?
   A) Same array reference may skip re-render
   B) Syntax error
   C) Deletes array
   D) Blocks events

**Q3.** When should you use setCount(prev => prev + 1)?
   A) When new state depends on previous state
   B) Never
   C) Only for strings
   D) Only in useEffect

**Q4.** Where can Hooks be called?
   A) Inside if statements
   B) Inside loops
   C) At the top level of React components/custom hooks
   D) In plain utils

**Q5.** What triggers a React component to re-render?
   A) Mutating a local let variable
   B) Calling a state setter with a new value
   C) console.log
   D) CSS hover

---
## Answer Key
- **Q1:** B (A [state, setState] 2-element array)
- **Q2:** A (Same array reference may skip re-render)
- **Q3:** A (When new state depends on previous state)
- **Q4:** C (At the top level of React components/custom hooks)
- **Q5:** B (Calling a state setter with a new value)
