# Quiz — Day 88: Search, Multi-Filter, Sorting & Server-Side Pagination

**Q1.** Why sync catalog filters with React Router useSearchParams()?
   A) Users can bookmark, share, and refresh filtered results
   B) Required by Express
   C) Encrypts URL
   D) Faster CSS

**Q2.** Why use a SORT_MAP allowlist instead of passing req.query.sort directly to DB?
   A) Prevents sorting on unindexed or private fields
   B) Shorter JSON
   C) Fixes 404
   D) Required by Vite

**Q3.** What should happen to page number when a user changes the search query?
   A) Stay on page 5
   B) Reset back to page 1
   C) Go to last page
   D) Become 0

**Q4.** How do you fetch paginated items and total count faster?
   A) Promise.all([find, countDocuments])
   B) Two sequential awaits
   C) setTimeout
   D) localStorage

**Q5.** What is totalPages when total = 25 and limit = 10?
   A) 2
   B) 2.5
   C) 3 (Math.ceil)
   D) 25

---
## Answer Key
- **Q1:** A (Users can bookmark, share, and refresh filtered results)
- **Q2:** A (Prevents sorting on unindexed or private fields)
- **Q3:** B (Reset back to page 1)
- **Q4:** A (Promise.all([find, countDocuments]))
- **Q5:** C (3 (Math.ceil))
