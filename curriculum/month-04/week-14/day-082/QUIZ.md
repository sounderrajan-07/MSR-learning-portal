# Quiz — Day 82: Role-Based Access Control (RBAC) & Ownership Checks

**Q1.** What HTTP status code should RBAC return when a logged-in student hits an admin route?
   A) 401 Unauthorized
   B) 403 Forbidden
   C) 404 Not Found
   D) 500

**Q2.** What is an IDOR vulnerability?
   A) Accessing another user’s record just by changing the :id in the URL
   B) Slow SQL query
   C) Missing CSS
   D) Expired SSL

**Q3.** Why force role: "student" on public registration instead of reading req.body.role?
   A) Prevents privilege escalation where a user signs up as admin
   B) Shorter code
   C) Required by bcrypt
   D) Faster JSON

**Q4.** In what order must protect and requireRole run?
   A) requireRole then protect
   B) protect then requireRole
   C) Either order
   D) Only requireRole

**Q5.** How do you compare MongoDB/Prisma IDs safely?
   A) a === b object ref
   B) String(a) === String(b)
   C) a > b
   D) a + b

---
## Answer Key
- **Q1:** B (403 Forbidden)
- **Q2:** A (Accessing another user’s record just by changing the :id in the URL)
- **Q3:** A (Prevents privilege escalation where a user signs up as admin)
- **Q4:** B (protect then requireRole)
- **Q5:** B (String(a) === String(b))
