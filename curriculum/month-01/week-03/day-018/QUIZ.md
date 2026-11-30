# Quiz — Day 18: Mini Project Lab: Calculator & Number Guessing Game

**Q1.** Which expression produces a random integer from 1 to 10?
   A) Math.random() * 10
   B) Math.floor(Math.random() * 10) + 1
   C) Math.round(Math.random() * 9)
   D) Math.ceil(Math.random() * 9)

**Q2.** How do you safely check if a parsed number is Not-a-Number?
   A) x === NaN
   B) Number.isNaN(x)
   C) typeof x === "NaN"
   D) x == null

**Q3.** Why guard b === 0 in divide(a, b)?
   A) Prevent syntax error
   B) Avoid Infinity/invalid math result
   C) Speed up loop
   D) Convert to string

**Q4.** Which operator converts "42" to number 42 cleanly?
   A) Number("42")
   B) Boolean("42")
   C) String(42)
   D) Array("42")

**Q5.** Why separate game logic from UI prompts?
   A) Easier testing and reuse
   B) Required by browser
   C) Makes HTML smaller
   D) Removes CSS

---
## Answer Key
- **Q1:** B (Math.floor(Math.random() * 10) + 1)
- **Q2:** B (Number.isNaN(x))
- **Q3:** B (Avoid Infinity/invalid math result)
- **Q4:** A (Number("42"))
- **Q5:** A (Easier testing and reuse)
