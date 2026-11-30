# Week 7 Assessment Quiz (Days 37–42)

**Q1. (Day 37)** What does useState(0) return?
   A) A single number
   B) A [state, setState] 2-element array
   C) An object
   D) A Promise

**Q2. (Day 37)** Why avoid tags.push("x"); setTags(tags);?
   A) Same array reference may skip re-render
   B) Syntax error
   C) Deletes array
   D) Blocks events

**Q3. (Day 37)** When should you use setCount(prev => prev + 1)?
   A) When new state depends on previous state
   B) Never
   C) Only for strings
   D) Only in useEffect

**Q4. (Day 38)** Which two props make an <input type="text"> a controlled component?
   A) id and class
   B) value and onChange
   C) defaultValue and ref
   D) name and type

**Q5. (Day 38)** Which event property holds a checkbox boolean state?
   A) e.target.value
   B) e.target.checked
   C) e.target.selected
   D) e.target.active

**Q6. (Day 38)** What does [e.target.name]: e.target.value use?
   A) Array destructuring
   B) Computed property name
   C) Closure
   D) Memoization

**Q7. (Day 39)** Where should shared state between two sibling components live?
   A) In localStorage
   B) In their closest common parent
   C) In window global
   D) In CSS

**Q8. (Day 39)** Should filteredItems be stored in its own useState?
   A) Yes always
   B) No, derive it from items and query during render
   C) Only in Redux
   D) Only with refs

**Q9. (Day 39)** How does a child component update lifted parent state?
   A) Mutates props
   B) Calls a callback function passed via props
   C) Imports parent state
   D) Uses DOM query

**Q10. (Day 40)** When does useEffect(..., []) run?
   A) Every render
   B) Once after initial mount
   C) Never
   D) Before render

**Q11. (Day 40)** When does the cleanup function returned from useEffect run?
   A) Before next effect run and on unmount
   B) Only on page reload
   C) Before mount
   D) Never

**Q12. (Day 40)** What causes an infinite loop in useEffect?
   A) Empty [] array
   B) Updating a state inside useEffect that is in its own dependency array without guard
   C) Using console.log
   D) Returning cleanup

**Q13. (Day 41)** Why should useEffect(async () => ...) NOT be written directly?
   A) async functions return a Promise, not a cleanup function
   B) Syntax error
   C) Blocks Vite
   D) Disables fetch

**Q14. (Day 41)** What does AbortController prevent in React data fetching?
   A) CSS flicker
   B) Stale/out-of-order responses and memory leaks
   C) CORS
   D) JSON parsing

**Q15. (Day 41)** Which error name should be ignored when AbortController cancels a fetch?
   A) TypeError
   B) AbortError
   C) SyntaxError
   D) RangeError

**Q16. (Day 42)** Why pass a function () => JSON.parse(...) to useState?
   A) Runs only on initial mount instead of every render
   B) Makes it async
   C) Required for strings
   D) Prevents JSX

**Q17. (Day 42)** What happens if expense.amount stays a string during reduce?
   A) String concatenation instead of addition
   B) Throws error
   C) Rounds to 0
   D) Deletes item

**Q18. (Day 42)** Which hook syncs expenses state to localStorage on change?
   A) useRef
   B) useEffect
   C) useMemo
   D) useId

