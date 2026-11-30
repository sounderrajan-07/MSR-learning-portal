# Quiz — Day 28: Sync vs Async JS, Callbacks & Promises

**Q1.** What are the three states of a Promise?
   A) start, run, stop
   B) pending, fulfilled, rejected
   C) open, closed, error
   D) init, wait, done

**Q2.** Which queue runs first after the call stack empties?
   A) Macrotask queue
   B) Microtask queue
   C) Render queue
   D) Disk queue

**Q3.** Which method handles a rejected Promise?
   A) .then()
   B) .catch()
   C) .resolve()
   D) .map()

**Q4.** What does Promise.all([p1, p2]) do if p1 rejects?
   A) Ignores p1
   B) Immediately rejects
   C) Waits forever
   D) Returns null

**Q5.** Which method always runs whether a Promise fulfilled or rejected?
   A) .finally()
   B) .done()
   C) .end()
   D) .complete()

---
## Answer Key
- **Q1:** B (pending, fulfilled, rejected)
- **Q2:** B (Microtask queue)
- **Q3:** B (.catch())
- **Q4:** B (Immediately rejects)
- **Q5:** A (.finally())
