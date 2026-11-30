# Quiz — Day 41: Fetching Data in React + Loading/Error/Empty States

**Q1.** Why should useEffect(async () => ...) NOT be written directly?
   A) async functions return a Promise, not a cleanup function
   B) Syntax error
   C) Blocks Vite
   D) Disables fetch

**Q2.** What does AbortController prevent in React data fetching?
   A) CSS flicker
   B) Stale/out-of-order responses and memory leaks
   C) CORS
   D) JSON parsing

**Q3.** Which error name should be ignored when AbortController cancels a fetch?
   A) TypeError
   B) AbortError
   C) SyntaxError
   D) RangeError

**Q4.** What ARIA role is helpful for an error alert banner?
   A) role="banner"
   B) role="alert"
   C) role="nav"
   D) role="img"

**Q5.** When should loading be set to false?
   A) In finally block
   B) Before fetch
   C) Never
   D) On click

---
## Answer Key
- **Q1:** A (async functions return a Promise, not a cleanup function)
- **Q2:** B (Stale/out-of-order responses and memory leaks)
- **Q3:** B (AbortError)
- **Q4:** B (role="alert")
- **Q5:** A (In finally block)
