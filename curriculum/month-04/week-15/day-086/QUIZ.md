# Quiz — Day 86: Axios Interceptors, Token Refresh & Global Auth State

**Q1.** Why set originalRequest._retry = true in a 401 interceptor?
   A) Prevents an infinite retry loop if refresh also fails
   B) Speeds up upload
   C) Adds CORS
   D) Clears cache

**Q2.** What happens if 4 parallel API calls get 401 at the same time without a shared refreshPromise?
   A) 4 concurrent /refresh calls can invalidate rotated tokens
   B) Works faster
   C) Nothing
   D) Fixes 404

**Q3.** When should the user be logged out and sent to /login?
   A) On any 404
   B) When /auth/refresh fails with 401
   C) On 201
   D) On network success

**Q4.** Which Axios interceptor type handles 401 responses?
   A) Request interceptor
   B) Response error interceptor
   C) URL interceptor
   D) Header parser

**Q5.** Should /auth/login itself trigger silent token refresh on 401?
   A) Yes
   B) No, wrong password 401 should show login error directly
   C) Always
   D) Only for admin

---
## Answer Key
- **Q1:** A (Prevents an infinite retry loop if refresh also fails)
- **Q2:** A (4 concurrent /refresh calls can invalidate rotated tokens)
- **Q3:** B (When /auth/refresh fails with 401)
- **Q4:** B (Response error interceptor)
- **Q5:** B (No, wrong password 401 should show login error directly)
