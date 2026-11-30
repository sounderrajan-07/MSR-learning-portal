# Week 15 Answer Key (Days 85–90)

- **Q1:** A — Prevents redirecting an already-logged-in user to /login before /auth/me resolves
- **Q2:** B — No, backend API middleware must also enforce auth & role checks
- **Q3:** A — Avoids trapping user in a Back-button redirect loop
- **Q4:** A — Prevents an infinite retry loop if refresh also fails
- **Q5:** A — 4 concurrent /refresh calls can invalidate rotated tokens
- **Q6:** B — When /auth/refresh fails with 401
- **Q7:** B — multer
- **Q8:** A — Prevents path traversal (../) and special character bugs
- **Q9:** A — Serverless filesystems are ephemeral and read-only outside /tmp
- **Q10:** A — Users can bookmark, share, and refresh filtered results
- **Q11:** A — Prevents sorting on unindexed or private fields
- **Q12:** B — Reset back to page 1
- **Q13:** C — On the backend server from DB prices
- **Q14:** B — Cryptographic HMAC signature verification
- **Q15:** B — nodemailer
- **Q16:** B — protect + requireRole("admin")
- **Q17:** A — Prevents overselling out-of-stock items
- **Q18:** B — Paginated items + total/totalPages metadata
