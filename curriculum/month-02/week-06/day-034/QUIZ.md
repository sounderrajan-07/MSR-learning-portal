# Quiz — Day 34: Conditional Rendering & Rendering Lists with key

**Q1.** What renders in JSX if count is 0 in {count && <Badge />}?
   A) Nothing
   B) 0
   C) false
   D) null

**Q2.** Why does React require a key prop on .map() list items?
   A) For CSS styling
   B) To track item identity across re-renders
   C) For SEO
   D) To sort automatically

**Q3.** What is the best value for key?
   A) Math.random()
   B) Array index
   C) Stable unique ID from data
   D) Item title

**Q4.** Why is key={Math.random()} an anti-pattern?
   A) Unmounts and remounts every item on every render
   B) Syntax error
   C) Too short
   D) Not allowed in JSX

**Q5.** Which JS method is standard for rendering arrays in JSX?
   A) forEach
   B) map
   C) reduce
   D) splice

---
## Answer Key
- **Q1:** B (0)
- **Q2:** B (To track item identity across re-renders)
- **Q3:** C (Stable unique ID from data)
- **Q4:** A (Unmounts and remounts every item on every render)
- **Q5:** B (map)
