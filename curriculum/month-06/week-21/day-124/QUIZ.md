# Quiz — Day 124: Implementing Auth, JWT & Role-Based Permissions

**Q1.** Which fields must NEVER be returned in /auth/login or /auth/me user objects?
   A) name and role
   B) passwordHash and refreshTokenHash
   C) email
   D) id

**Q2.** What status should missing/expired JWT return?
   A) 200
   B) 400
   C) 401 Unauthorized
   D) 404

**Q3.** What status should valid student token hitting an admin-only endpoint return?
   A) 401
   B) 403 Forbidden
   C) 404
   D) 500

**Q4.** Why apply authLimiter to /auth/login?
   A) Stops brute-force password attacks
   B) Speeds up DB
   C) Adds CORS
   D) Creates tokens

**Q5.** How do you prevent User A from deleting User B’s project?
   A) Check String(project.owner) === String(req.user.id)
   B) Hide delete button in CSS only
   C) Use GET
   D) Skip auth

---
## Answer Key
- **Q1:** B (passwordHash and refreshTokenHash)
- **Q2:** C (401 Unauthorized)
- **Q3:** B (403 Forbidden)
- **Q4:** A (Stops brute-force password attacks)
- **Q5:** A (Check String(project.owner) === String(req.user.id))
