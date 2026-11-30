# Quiz — Day 40: useEffect Hook, Dependency Arrays & Cleanup

**Q1.** When does useEffect(..., []) run?
   A) Every render
   B) Once after initial mount
   C) Never
   D) Before render

**Q2.** When does the cleanup function returned from useEffect run?
   A) Before next effect run and on unmount
   B) Only on page reload
   C) Before mount
   D) Never

**Q3.** What causes an infinite loop in useEffect?
   A) Empty [] array
   B) Updating a state inside useEffect that is in its own dependency array without guard
   C) Using console.log
   D) Returning cleanup

**Q4.** Why does React StrictMode run effects twice in dev?
   A) To expose missing cleanup functions
   B) Bug in Vite
   C) Slow network
   D) Production requirement

**Q5.** What should be in the dependency array?
   A) Nothing
   B) Every reactive prop/state read inside the effect
   C) Only strings
   D) CSS classes

---
## Answer Key
- **Q1:** B (Once after initial mount)
- **Q2:** A (Before next effect run and on unmount)
- **Q3:** B (Updating a state inside useEffect that is in its own dependency array without guard)
- **Q4:** A (To expose missing cleanup functions)
- **Q5:** B (Every reactive prop/state read inside the effect)
