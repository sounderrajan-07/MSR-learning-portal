# Quiz — Day 80: JSON Web Tokens (JWT): Signing, Verifying & Refresh Flow

**Q1.** Are JWT payloads encrypted by default?
   A) Yes, AES-256
   B) No, only Base64URL encoded and signed
   C) Only in HTTPS
   D) Only for admins

**Q2.** What are the 3 parts of a JWT?
   A) User, Pass, Role
   B) Header, Payload, Signature
   C) Key, Value, Salt
   D) Method, URL, Body

**Q3.** Why keep Access Token expiry short (e.g. 15m)?
   A) Limits damage window if an access token is leaked
   B) Required by Express
   C) Smaller string
   D) Faster CSS

**Q4.** Which function checks both JWT signature and expiration?
   A) jwt.decode()
   B) jwt.verify()
   C) jwt.sign()
   D) jwt.parse()

**Q5.** Why store a hash of the Refresh Token in the database?
   A) Allows revoking sessions on logout or breach
   B) Required by browser
   C) Makes token shorter
   D) Avoids CORS

---
## Answer Key
- **Q1:** B (No, only Base64URL encoded and signed)
- **Q2:** B (Header, Payload, Signature)
- **Q3:** A (Limits damage window if an access token is leaked)
- **Q4:** B (jwt.verify())
- **Q5:** A (Allows revoking sessions on logout or breach)
