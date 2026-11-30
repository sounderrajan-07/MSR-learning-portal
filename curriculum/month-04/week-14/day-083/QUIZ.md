# Quiz — Day 83: API Security: Rate Limiting, NoSQL Injection & XSS Defense

**Q1.** What attack does express-rate-limit on /api/v1/auth/login defend against?
   A) CSS injection
   B) Brute-force password guessing & credential stuffing
   C) SQL joins
   D) 404 errors

**Q2.** How does Zod z.string() help prevent NoSQL $gt injection?
   A) Rejects objects like { $gt: "" } where a string is expected
   B) Encrypts DB
   C) Disables JSON
   D) Adds indexes

**Q3.** Why set express.json({ limit: "2mb" })?
   A) Prevents huge payload denial-of-service (DoS) memory spikes
   B) Required by CORS
   C) Speeds up React
   D) Enables cookies

**Q4.** Does React JSX escape {userInput} by default?
   A) Yes
   B) No
   C) Only in production
   D) Only for numbers

**Q5.** Which attack injects malicious scripts into a page viewed by other users?
   A) CSRF
   B) XSS (Cross-Site Scripting)
   C) DDoS
   D) BGP hijack

---
## Answer Key
- **Q1:** B (Brute-force password guessing & credential stuffing)
- **Q2:** A (Rejects objects like { $gt: "" } where a string is expected)
- **Q3:** A (Prevents huge payload denial-of-service (DoS) memory spikes)
- **Q4:** A (Yes)
- **Q5:** B (XSS (Cross-Site Scripting))
