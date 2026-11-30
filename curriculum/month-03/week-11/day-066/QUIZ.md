# Quiz — Day 66: Mini Project Lab: Express.js Notes API

**Q1.** What status should POST /api/v1/notes return if title is empty?
   A) 200
   B) 201
   C) 400 Bad Request
   D) 500

**Q2.** What status should DELETE /api/v1/notes/unknown return?
   A) 200
   B) 204
   C) 404 Not Found
   D) 302

**Q3.** Which HTTP method updates only the title of an existing note?
   A) GET
   B) POST
   C) PATCH
   D) HEAD

**Q4.** Where should req.body parsing be enabled?
   A) Inside each controller
   B) Once globally via app.use(express.json())
   C) In package.json
   D) In .env

**Q5.** Why return { success: true, data: ... } consistently?
   A) Frontend clients can parse all responses uniformly
   B) Required by Node
   C) Smaller JSON
   D) Disables CORS

---
## Answer Key
- **Q1:** C (400 Bad Request)
- **Q2:** C (404 Not Found)
- **Q3:** C (PATCH)
- **Q4:** B (Once globally via app.use(express.json()))
- **Q5:** A (Frontend clients can parse all responses uniformly)
