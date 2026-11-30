# Quiz — Day 133: Automated Testing & Edge-Case Bug Hunting

**Q1.** Which paths should be prioritized for automated tests in a Capstone?
   A) Critical auth, RBAC, and core CRUD workflows
   B) Static footer text only
   C) CSS margin values
   D) Favicon

**Q2.** What status code should an invalid or expired token test assert?
   A) 200
   B) 401
   C) 404
   D) 500

**Q3.** What happens if a user double-clicks a Submit button without a guard?
   A) May create duplicate database records
   B) Improves speed
   C) Fixes validation
   D) Nothing

**Q4.** Why test empty-array edge cases in UI components?
   A) Ensures EmptyState renders instead of crashing on undefined[0]
   B) Faster CSS
   C) Required by Node
   D) Adds SEO

**Q5.** When should the full test suite run?
   A) Before every merge/deploy (and in CI)
   B) Once a year
   C) Never
   D) Only after crash

---
## Answer Key
- **Q1:** A (Critical auth, RBAC, and core CRUD workflows)
- **Q2:** B (401)
- **Q3:** A (May create duplicate database records)
- **Q4:** A (Ensures EmptyState renders instead of crashing on undefined[0])
- **Q5:** A (Before every merge/deploy (and in CI))
