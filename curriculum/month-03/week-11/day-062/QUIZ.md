# Quiz — Day 62: RESTful API Principles, HTTP Methods & Postman Testing

**Q1.** Which REST endpoint design follows best practices?
   A) POST /api/createUser
   B) POST /api/v1/users
   C) GET /api/deleteUser/5
   D) PUT /api/getUsers

**Q2.** What is the difference between PUT and PATCH?
   A) PUT replaces the whole resource; PATCH applies partial updates
   B) PATCH is only for files
   C) PUT is faster
   D) No difference

**Q3.** Which HTTP method should never mutate server state?
   A) POST
   B) GET
   C) DELETE
   D) PATCH

**Q4.** Which status code fits a newly created resource?
   A) 200
   B) 201
   C) 400
   D) 404

**Q5.** Why version APIs like /api/v1/?
   A) Allows evolving v2 without breaking existing v1 clients
   B) Required by Express
   C) Faster DNS
   D) Improves CSS

---
## Answer Key
- **Q1:** B (POST /api/v1/users)
- **Q2:** A (PUT replaces the whole resource; PATCH applies partial updates)
- **Q3:** B (GET)
- **Q4:** B (201)
- **Q5:** A (Allows evolving v2 without breaking existing v1 clients)
