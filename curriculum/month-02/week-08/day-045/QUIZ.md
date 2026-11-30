# Quiz — Day 45: useRef, useMemo, useCallback & Performance Basics

**Q1.** Does updating ref.current cause a React re-render?
   A) Yes
   B) No
   C) Only in StrictMode
   D) Only with numbers

**Q2.** Which hook caches the result of an expensive calculation?
   A) useRef
   B) useMemo
   C) useState
   D) useId

**Q3.** Which hook caches a function reference between renders?
   A) useCallback
   B) useMemo
   C) useEffect
   D) useContext

**Q4.** What is a common DOM use case for useRef?
   A) Managing API tokens
   B) Calling .focus() or .scrollIntoView()
   C) Replacing useState
   D) Routing

**Q5.** Why avoid wrapping trivial expressions in useMemo?
   A) Adds memory/comparison overhead with no benefit
   B) Throws error
   C) Disables JSX
   D) Breaks Vite

---
## Answer Key
- **Q1:** B (No)
- **Q2:** B (useMemo)
- **Q3:** A (useCallback)
- **Q4:** B (Calling .focus() or .scrollIntoView())
- **Q5:** A (Adds memory/comparison overhead with no benefit)
