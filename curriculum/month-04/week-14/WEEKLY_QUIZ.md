# Week 14 Assessment Quiz (Days 79–84)

**Q1. (Day 79)** Why are MD5 and SHA-256 bad choices for password storage?
   A) Too fast for brute-force cracking and lack built-in work factor
   B) Too slow
   C) Not supported in Node
   D) Produce strings

**Q2. (Day 79)** What does a salt prevent?
   A) SQL injection
   B) Rainbow table attacks and identical hashes for same passwords
   C) XSS
   D) CORS errors

**Q3. (Day 79)** Which function checks a plain login password against a stored bcrypt hash?
   A) bcrypt.hash()
   B) bcrypt.compare()
   C) bcrypt.decrypt()
   D) bcrypt.decode()

**Q4. (Day 80)** Are JWT payloads encrypted by default?
   A) Yes, AES-256
   B) No, only Base64URL encoded and signed
   C) Only in HTTPS
   D) Only for admins

**Q5. (Day 80)** What are the 3 parts of a JWT?
   A) User, Pass, Role
   B) Header, Payload, Signature
   C) Key, Value, Salt
   D) Method, URL, Body

**Q6. (Day 80)** Why keep Access Token expiry short (e.g. 15m)?
   A) Limits damage window if an access token is leaked
   B) Required by Express
   C) Smaller string
   D) Faster CSS

**Q7. (Day 81)** What does httpOnly: true on a cookie prevent?
   A) HTTPS requests
   B) Client-side JavaScript (document.cookie) from reading the token
   C) Server reading req.cookies
   D) CORS

**Q8. (Day 81)** What status code should protect() return if no token is provided?
   A) 200
   B) 400
   C) 401 Unauthorized
   D) 404

**Q9. (Day 81)** Why verify the user in DB inside protect() instead of trusting JWT claims alone?
   A) Detects suspended/deleted users or invalidated sessions immediately
   B) Required by JSON
   C) Makes JWT shorter
   D) Avoids bcrypt

**Q10. (Day 82)** What HTTP status code should RBAC return when a logged-in student hits an admin route?
   A) 401 Unauthorized
   B) 403 Forbidden
   C) 404 Not Found
   D) 500

**Q11. (Day 82)** What is an IDOR vulnerability?
   A) Accessing another user’s record just by changing the :id in the URL
   B) Slow SQL query
   C) Missing CSS
   D) Expired SSL

**Q12. (Day 82)** Why force role: "student" on public registration instead of reading req.body.role?
   A) Prevents privilege escalation where a user signs up as admin
   B) Shorter code
   C) Required by bcrypt
   D) Faster JSON

**Q13. (Day 83)** What attack does express-rate-limit on /api/v1/auth/login defend against?
   A) CSS injection
   B) Brute-force password guessing & credential stuffing
   C) SQL joins
   D) 404 errors

**Q14. (Day 83)** How does Zod z.string() help prevent NoSQL $gt injection?
   A) Rejects objects like { $gt: "" } where a string is expected
   B) Encrypts DB
   C) Disables JSON
   D) Adds indexes

**Q15. (Day 83)** Why set express.json({ limit: "2mb" })?
   A) Prevents huge payload denial-of-service (DoS) memory spikes
   B) Required by CORS
   C) Speeds up React
   D) Enables cookies

**Q16. (Day 84)** What happens on logout in a refresh-token auth system?
   A) Clear refreshTokenHash in DB and clear cookies
   B) Delete user account
   C) Drop database
   D) Nothing

**Q17. (Day 84)** Why hash reset-password tokens before saving to DB?
   A) Even if DB is leaked, attackers cannot use raw reset tokens
   B) Shorter string
   C) Required by Nodemailer
   D) Faster CSS

**Q18. (Day 84)** What status code indicates an account is temporarily locked after failed logins?
   A) 200
   B) 404
   C) 423 Locked (or 429)
   D) 301

