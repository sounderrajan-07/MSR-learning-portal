# Quiz — Day 64: Params, Query Strings, Pagination & Filtering

**Q1.** Where is :courseId stored for route /courses/:courseId?
   A) req.query
   B) req.params
   C) req.body
   D) req.headers

**Q2.** Where is ?page=2&sort=asc stored in Express?
   A) req.params
   B) req.query
   C) req.body
   D) req.cookies

**Q3.** What is the correct skip formula for 1-based pagination?
   A) page * limit
   B) (page - 1) * limit
   C) limit - page
   D) page + limit

**Q4.** Why cap limit (e.g. Math.min(limit, 50)) on list APIs?
   A) Prevents clients from requesting 1,000,000 rows and crashing DB/RAM
   B) Required by HTTP
   C) Fixes CORS
   D) Sorts faster

**Q5.** What data type are values inside req.query by default?
   A) Number
   B) String (or array/undefined)
   C) Boolean
   D) Date

---
## Answer Key
- **Q1:** B (req.params)
- **Q2:** B (req.query)
- **Q3:** B ((page - 1) * limit)
- **Q4:** A (Prevents clients from requesting 1,000,000 rows and crashing DB/RAM)
- **Q5:** B (String (or array/undefined))
