# Quiz — Day 85: Full-Stack Auth Flow: React Login/Register + Protected Routes

**Q1.** Why must ProtectedRoute wait while authLoading is true?
   A) Prevents redirecting an already-logged-in user to /login before /auth/me resolves
   B) Makes CSS load
   C) Required by Vite
   D) Clears localStorage

**Q2.** Does <ProtectedRoute> alone secure admin data?
   A) Yes
   B) No, backend API middleware must also enforce auth & role checks
   C) Only in Chrome
   D) Only with Tailwind

**Q3.** Why pass replace to <Navigate to="/login" replace />?
   A) Avoids trapping user in a Back-button redirect loop
   B) Reloads page
   C) Deletes cookies
   D) Changes theme

**Q4.** Which endpoint restores user session on page refresh?
   A) POST /auth/register
   B) GET /api/v1/auth/me
   C) DELETE /auth/logout
   D) GET /health

**Q5.** Where should admin users be redirected after login?
   A) /admin/dashboard
   B) /404
   C) /register
   D) /public

---
## Answer Key
- **Q1:** A (Prevents redirecting an already-logged-in user to /login before /auth/me resolves)
- **Q2:** B (No, backend API middleware must also enforce auth & role checks)
- **Q3:** A (Avoids trapping user in a Back-button redirect loop)
- **Q4:** B (GET /api/v1/auth/me)
- **Q5:** A (/admin/dashboard)
