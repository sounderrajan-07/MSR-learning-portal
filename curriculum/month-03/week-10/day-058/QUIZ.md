# Quiz — Day 58: Node http Module, Request/Response Cycle & Status Codes

**Q1.** Which HTTP status code indicates a new resource was successfully created?
   A) 200
   B) 201
   C) 204
   D) 301

**Q2.** Which status code means authentication is missing or invalid?
   A) 400
   B) 401
   C) 404
   D) 500

**Q3.** Which status code means authenticated user lacks permission?
   A) 401
   B) 403
   C) 404
   D) 429

**Q4.** What happens if a Node http handler never calls res.end()?
   A) Auto-closes in 1ms
   B) Client request hangs/times out
   C) Returns 200
   D) Restarts server

**Q5.** Which header tells clients the response body is JSON?
   A) Accept
   B) Content-Type: application/json
   C) Authorization
   D) Host

---
## Answer Key
- **Q1:** B (201)
- **Q2:** B (401)
- **Q3:** B (403)
- **Q4:** B (Client request hangs/times out)
- **Q5:** B (Content-Type: application/json)
