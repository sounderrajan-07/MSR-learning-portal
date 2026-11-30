# Quiz — Day 79: Auth Concepts, Password Hashing with bcrypt

**Q1.** Why are MD5 and SHA-256 bad choices for password storage?
   A) Too fast for brute-force cracking and lack built-in work factor
   B) Too slow
   C) Not supported in Node
   D) Produce strings

**Q2.** What does a salt prevent?
   A) SQL injection
   B) Rainbow table attacks and identical hashes for same passwords
   C) XSS
   D) CORS errors

**Q3.** Which function checks a plain login password against a stored bcrypt hash?
   A) bcrypt.hash()
   B) bcrypt.compare()
   C) bcrypt.decrypt()
   D) bcrypt.decode()

**Q4.** Why return "Invalid email or password" instead of "Email not found"?
   A) Prevents attackers from discovering registered user emails
   B) Shorter string
   C) Required by HTTP
   D) Faster DB

**Q5.** What is Authentication?
   A) Verifying a user’s identity
   B) Checking admin permissions
   C) Compressing JSON
   D) Styling buttons

---
## Answer Key
- **Q1:** A (Too fast for brute-force cracking and lack built-in work factor)
- **Q2:** B (Rainbow table attacks and identical hashes for same passwords)
- **Q3:** B (bcrypt.compare())
- **Q4:** A (Prevents attackers from discovering registered user emails)
- **Q5:** A (Verifying a user’s identity)
