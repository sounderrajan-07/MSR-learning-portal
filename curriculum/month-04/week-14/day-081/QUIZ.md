# Quiz — Day 81: Protected Routes Middleware & httpOnly Cookies vs Headers

**Q1.** What does httpOnly: true on a cookie prevent?
   A) HTTPS requests
   B) Client-side JavaScript (document.cookie) from reading the token
   C) Server reading req.cookies
   D) CORS

**Q2.** What status code should protect() return if no token is provided?
   A) 200
   B) 400
   C) 401 Unauthorized
   D) 404

**Q3.** Why verify the user in DB inside protect() instead of trusting JWT claims alone?
   A) Detects suspended/deleted users or invalidated sessions immediately
   B) Required by JSON
   C) Makes JWT shorter
   D) Avoids bcrypt

**Q4.** What prefix precedes a JWT in the Authorization header?
   A) Token 
   B) Bearer 
   C) JWT 
   D) Basic 

**Q5.** Which cookie flag helps defend against CSRF?
   A) sameSite: "lax" or "strict"
   B) maxAge
   C) domain
   D) path

---
## Answer Key
- **Q1:** B (Client-side JavaScript (document.cookie) from reading the token)
- **Q2:** C (401 Unauthorized)
- **Q3:** A (Detects suspended/deleted users or invalidated sessions immediately)
- **Q4:** B (Bearer )
- **Q5:** A (sameSite: "lax" or "strict")
