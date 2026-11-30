# Week 15 Assessment Quiz (Days 85–90)

**Q1. (Day 85)** Why must ProtectedRoute wait while authLoading is true?
   A) Prevents redirecting an already-logged-in user to /login before /auth/me resolves
   B) Makes CSS load
   C) Required by Vite
   D) Clears localStorage

**Q2. (Day 85)** Does <ProtectedRoute> alone secure admin data?
   A) Yes
   B) No, backend API middleware must also enforce auth & role checks
   C) Only in Chrome
   D) Only with Tailwind

**Q3. (Day 85)** Why pass replace to <Navigate to="/login" replace />?
   A) Avoids trapping user in a Back-button redirect loop
   B) Reloads page
   C) Deletes cookies
   D) Changes theme

**Q4. (Day 86)** Why set originalRequest._retry = true in a 401 interceptor?
   A) Prevents an infinite retry loop if refresh also fails
   B) Speeds up upload
   C) Adds CORS
   D) Clears cache

**Q5. (Day 86)** What happens if 4 parallel API calls get 401 at the same time without a shared refreshPromise?
   A) 4 concurrent /refresh calls can invalidate rotated tokens
   B) Works faster
   C) Nothing
   D) Fixes 404

**Q6. (Day 86)** When should the user be logged out and sent to /login?
   A) On any 404
   B) When /auth/refresh fails with 401
   C) On 201
   D) On network success

**Q7. (Day 87)** Which Express middleware parses multipart/form-data file uploads?
   A) cors
   B) multer
   C) helmet
   D) cookie-parser

**Q8. (Day 87)** Why sanitize req.file.originalname before saving to disk?
   A) Prevents path traversal (../) and special character bugs
   B) Compresses PNG
   C) Required by React
   D) Adds auth

**Q9. (Day 87)** Why should production Vercel apps store uploads in S3/Cloudinary rather than local disk?
   A) Serverless filesystems are ephemeral and read-only outside /tmp
   B) S3 is free always
   C) Browsers require S3
   D) Multer forbids disk

**Q10. (Day 88)** Why sync catalog filters with React Router useSearchParams()?
   A) Users can bookmark, share, and refresh filtered results
   B) Required by Express
   C) Encrypts URL
   D) Faster CSS

**Q11. (Day 88)** Why use a SORT_MAP allowlist instead of passing req.query.sort directly to DB?
   A) Prevents sorting on unindexed or private fields
   B) Shorter JSON
   C) Fixes 404
   D) Required by Vite

**Q12. (Day 88)** What should happen to page number when a user changes the search query?
   A) Stay on page 5
   B) Reset back to page 1
   C) Go to last page
   D) Become 0

**Q13. (Day 89)** Where must final checkout prices be calculated before creating a payment order?
   A) In React state
   B) In localStorage
   C) On the backend server from DB prices
   D) In URL query

**Q14. (Day 89)** How do payment gateways prove a webhook request genuinely came from them?
   A) User-Agent header
   B) Cryptographic HMAC signature verification
   C) Cookie
   D) IP city

**Q15. (Day 89)** Which Node library sends SMTP transactional emails?
   A) multer
   B) nodemailer
   C) helmet
   D) zod

**Q16. (Day 90)** Which middleware protects POST /api/v1/products?
   A) cors only
   B) protect + requireRole("admin")
   C) morgan only
   D) none

**Q17. (Day 90)** Why store a numeric stock field on Product?
   A) Prevents overselling out-of-stock items
   B) For CSS layout
   C) For JWT
   D) For sorting

**Q18. (Day 90)** What should GET /api/v1/products return?
   A) All 100,000 rows unpaginated
   B) Paginated items + total/totalPages metadata
   C) Admin passwords
   D) HTML

