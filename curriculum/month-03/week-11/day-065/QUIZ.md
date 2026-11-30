# Quiz — Day 65: Centralized Error Handling & Async Wrappers

**Q1.** Where must errorHandler be registered in app.js?
   A) First middleware
   B) After all routes and notFoundHandler
   C) Before express.json()
   D) Inside routes

**Q2.** What does asyncHandler do when an async controller throws?
   A) Crashes Node
   B) Calls next(err) automatically
   C) Returns 200
   D) Retries 3 times

**Q3.** Why hide err.stack in production responses?
   A) Prevents leaking internal file paths and implementation details
   B) Saves CSS
   C) Required by JSON
   D) Makes HTTP 201

**Q4.** What distinguishes error middleware from normal middleware in Express?
   A) Name must be errorHandler
   B) 4 parameters: (err, req, res, next)
   C) Must be async
   D) Must use Router

**Q5.** What default status code should unknown errors return?
   A) 200
   B) 400
   C) 404
   D) 500

---
## Answer Key
- **Q1:** B (After all routes and notFoundHandler)
- **Q2:** B (Calls next(err) automatically)
- **Q3:** A (Prevents leaking internal file paths and implementation details)
- **Q4:** B (4 parameters: (err, req, res, next))
- **Q5:** D (500)
