# Quiz — Day 84: Mini Project Lab: Production Auth & RBAC System

**Q1.** What happens on logout in a refresh-token auth system?
   A) Clear refreshTokenHash in DB and clear cookies
   B) Delete user account
   C) Drop database
   D) Nothing

**Q2.** Why hash reset-password tokens before saving to DB?
   A) Even if DB is leaked, attackers cannot use raw reset tokens
   B) Shorter string
   C) Required by Nodemailer
   D) Faster CSS

**Q3.** What status code indicates an account is temporarily locked after failed logins?
   A) 200
   B) 404
   C) 423 Locked (or 429)
   D) 301

**Q4.** Which role can approve pending student registrations?
   A) guest
   B) admin
   C) anonymous
   D) student

**Q5.** What does /api/v1/auth/me return?
   A) All users
   B) Currently authenticated user profile
   C) Server .env
   D) Database password

---
## Answer Key
- **Q1:** A (Clear refreshTokenHash in DB and clear cookies)
- **Q2:** A (Even if DB is leaked, attackers cannot use raw reset tokens)
- **Q3:** C (423 Locked (or 429))
- **Q4:** B (admin)
- **Q5:** B (Currently authenticated user profile)
