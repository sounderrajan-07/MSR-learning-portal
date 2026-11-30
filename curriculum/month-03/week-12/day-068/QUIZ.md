# Quiz — Day 68: Request Validation in Express (Zod / Express-Validator)

**Q1.** Why is server-side validation mandatory even if React validates forms?
   A) Attackers can call the API directly with curl/Postman
   B) React validation is slow
   C) Browsers require it
   D) Zod only runs in Node

**Q2.** What HTTP status code should validation failures return?
   A) 200
   B) 400 Bad Request
   C) 401
   D) 500

**Q3.** Why assign req.body = parsed.data after Zod parses?
   A) Strips unknown fields and applies defaults/coercions
   B) Deletes body
   C) Encrypts JSON
   D) Logs user out

**Q4.** What does schema.safeParse() return on failure?
   A) Throws SyntaxError
   B) { success: false, error }
   C) null
   D) undefined

**Q5.** Where should validateBody() be placed in a route?
   A) After controller
   B) Before controller
   C) In errorHandler
   D) In frontend CSS

---
## Answer Key
- **Q1:** A (Attackers can call the API directly with curl/Postman)
- **Q2:** B (400 Bad Request)
- **Q3:** A (Strips unknown fields and applies defaults/coercions)
- **Q4:** B ({ success: false, error })
- **Q5:** B (Before controller)
