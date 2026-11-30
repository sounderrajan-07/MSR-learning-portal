# Quiz — Day 63: Middleware Architecture (Built-in, Custom, Third-Party)

**Q1.** What happens if a middleware neither calls res.send/json nor calls next()?
   A) Skips to next route
   B) Request hangs until timeout
   C) Returns 200
   D) Throws 404

**Q2.** How many parameters does Express error-handling middleware take?
   A) 2
   B) 3
   C) 4 (err, req, res, next)
   D) 5

**Q3.** What does next(err) do in Express?
   A) Continues normal routes
   B) Skips straight to error-handling middleware
   C) Restarts server
   D) Deletes req.body

**Q4.** Which middleware sets security HTTP headers?
   A) morgan
   B) helmet
   C) multer
   D) cors

**Q5.** Where do auth middlewares typically attach the authenticated user?
   A) res.user
   B) req.user
   C) process.user
   D) app.user

---
## Answer Key
- **Q1:** B (Request hangs until timeout)
- **Q2:** C (4 (err, req, res, next))
- **Q3:** B (Skips straight to error-handling middleware)
- **Q4:** B (helmet)
- **Q5:** B (req.user)
