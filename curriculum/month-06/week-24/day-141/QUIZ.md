# Quiz — Day 141: JavaScript & React Deep-Dive Interview Questions

**Q1.** What is the output order of: sync A, setTimeout B, Promise.then C, sync D?
   A) A, B, C, D
   B) A, D, B, C
   C) A, D, C, B
   D) C, A, D, B

**Q2.** What is the Temporal Dead Zone (TDZ) in JavaScript?
   A) Period between entering block scope and let/const initialization where access throws ReferenceError
   B) A timezone
   C) A React hook
   D) A CSS bug

**Q3.** What is the difference between debounce and throttle?
   A) Debounce waits until activity pauses; throttle runs at most once per interval
   B) Same thing
   C) Throttle is only for CSS
   D) Debounce is async only

**Q4.** Why does React warn against mutating state directly?
   A) Object reference stays identical so React may skip re-rendering
   B) Syntax error
   C) Deletes DOM
   D) Slows network

**Q5.** When does a stale closure occur in useEffect?
   A) When an effect reads state/props omitted from its dependency array
   B) When CSS is missing
   C) When array is empty
   D) On 404

---
## Answer Key
- **Q1:** C (A, D, C, B)
- **Q2:** A (Period between entering block scope and let/const initialization where access throws ReferenceError)
- **Q3:** A (Debounce waits until activity pauses; throttle runs at most once per interval)
- **Q4:** A (Object reference stays identical so React may skip re-rendering)
- **Q5:** A (When an effect reads state/props omitted from its dependency array)
