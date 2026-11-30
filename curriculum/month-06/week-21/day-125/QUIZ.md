# Quiz — Day 125: Building Core CRUD Endpoints & Validation

**Q1.** Where should the creator/owner ID of a newly created resource come from?
   A) req.body.userId
   B) req.user._id (set by protect middleware)
   C) req.query.owner
   D) Hardcoded

**Q2.** What status code should invalid Zod req.body return?
   A) 200
   B) 400 Bad Request
   C) 401
   D) 500

**Q3.** Why paginate list endpoints?
   A) Keeps memory usage and response payloads fast as data grows
   B) Required by CSS
   C) Disables SQL
   D) Avoids JWT

**Q4.** What should happen if PATCH /items/:id targets a non-existent ID?
   A) Create it silently
   B) Return 404 Not Found
   C) Return 200 null
   D) Crash

**Q5.** Which middleware catches rejected async controller promises?
   A) asyncHandler
   B) helmet
   C) cors
   D) morgan

---
## Answer Key
- **Q1:** B (req.user._id (set by protect middleware))
- **Q2:** B (400 Bad Request)
- **Q3:** A (Keeps memory usage and response payloads fast as data grows)
- **Q4:** B (Return 404 Not Found)
- **Q5:** A (asyncHandler)
