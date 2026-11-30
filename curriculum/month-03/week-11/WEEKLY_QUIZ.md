# Week 11 Assessment Quiz (Days 61–66)

**Q1. (Day 61)** Which middleware parses incoming JSON request bodies into req.body?
   A) express.static()
   B) express.json()
   C) express.Router()
   D) cors()

**Q2. (Day 61)** Why separate app.js from server.js (app.listen)?
   A) Allows Supertest and serverless platforms like Vercel to import app without binding a port
   B) Required by HTML
   C) Makes CSS faster
   D) Avoids npm

**Q3. (Day 61)** In what order does Express evaluate middleware and routes?
   A) Alphabetical
   B) Top-to-bottom registration order
   C) Bottom-to-top
   D) Random

**Q4. (Day 62)** Which REST endpoint design follows best practices?
   A) POST /api/createUser
   B) POST /api/v1/users
   C) GET /api/deleteUser/5
   D) PUT /api/getUsers

**Q5. (Day 62)** What is the difference between PUT and PATCH?
   A) PUT replaces the whole resource; PATCH applies partial updates
   B) PATCH is only for files
   C) PUT is faster
   D) No difference

**Q6. (Day 62)** Which HTTP method should never mutate server state?
   A) POST
   B) GET
   C) DELETE
   D) PATCH

**Q7. (Day 63)** What happens if a middleware neither calls res.send/json nor calls next()?
   A) Skips to next route
   B) Request hangs until timeout
   C) Returns 200
   D) Throws 404

**Q8. (Day 63)** How many parameters does Express error-handling middleware take?
   A) 2
   B) 3
   C) 4 (err, req, res, next)
   D) 5

**Q9. (Day 63)** What does next(err) do in Express?
   A) Continues normal routes
   B) Skips straight to error-handling middleware
   C) Restarts server
   D) Deletes req.body

**Q10. (Day 64)** Where is :courseId stored for route /courses/:courseId?
   A) req.query
   B) req.params
   C) req.body
   D) req.headers

**Q11. (Day 64)** Where is ?page=2&sort=asc stored in Express?
   A) req.params
   B) req.query
   C) req.body
   D) req.cookies

**Q12. (Day 64)** What is the correct skip formula for 1-based pagination?
   A) page * limit
   B) (page - 1) * limit
   C) limit - page
   D) page + limit

**Q13. (Day 65)** Where must errorHandler be registered in app.js?
   A) First middleware
   B) After all routes and notFoundHandler
   C) Before express.json()
   D) Inside routes

**Q14. (Day 65)** What does asyncHandler do when an async controller throws?
   A) Crashes Node
   B) Calls next(err) automatically
   C) Returns 200
   D) Retries 3 times

**Q15. (Day 65)** Why hide err.stack in production responses?
   A) Prevents leaking internal file paths and implementation details
   B) Saves CSS
   C) Required by JSON
   D) Makes HTTP 201

**Q16. (Day 66)** What status should POST /api/v1/notes return if title is empty?
   A) 200
   B) 201
   C) 400 Bad Request
   D) 500

**Q17. (Day 66)** What status should DELETE /api/v1/notes/unknown return?
   A) 200
   B) 204
   C) 404 Not Found
   D) 302

**Q18. (Day 66)** Which HTTP method updates only the title of an existing note?
   A) GET
   B) POST
   C) PATCH
   D) HEAD

