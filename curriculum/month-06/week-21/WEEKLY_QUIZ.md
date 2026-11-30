# Week 21 Assessment Quiz (Days 121–126)

**Q1. (Day 121)** Why define MVP scope before coding a Capstone project?
   A) Prevents scope creep and ensures core features ship on time
   B) Avoids Git
   C) Skips database
   D) Removes CSS

**Q2. (Day 121)** What are Acceptance Criteria?
   A) Test conditions a feature must satisfy to be marked Done
   B) CSS colors
   C) Database passwords
   D) NPM scripts

**Q3. (Day 121)** What should wireframes focus on first?
   A) Layout hierarchy and user flow rather than pixel colors
   B) Font families only
   C) Animations
   D) Dockerfiles

**Q4. (Day 122)** Why finalize the API Contract before building UI screens?
   A) Frontend and backend can be built cleanly against agreed JSON shapes
   B) Skips database
   C) Avoids CSS
   D) Required by Vite

**Q5. (Day 122)** Where should unique constraints like User.email be enforced?
   A) Frontend only
   B) Database schema level (unique index)
   C) CSS
   D) README

**Q6. (Day 122)** Why create a seed script early in Sprint 1?
   A) Provides realistic test data immediately across local and cloud DBs
   B) Deletes tables
   C) Replaces auth
   D) Skips testing

**Q7. (Day 123)** Why avoid committing directly to main during large team feature work?
   A) Feature branches isolate unfinished work and allow PR review before merging
   B) Git forbids main commits
   C) Faster CSS
   D) Saves RAM

**Q8. (Day 123)** What should be committed in place of .env?
   A) .env.secret
   B) .env.example with empty/placeholder values
   C) node_modules
   D) dist/

**Q9. (Day 123)** What is the first endpoint to verify on the core server?
   A) /api/v1/health
   B) /admin/drop
   C) /login
   D) /static

**Q10. (Day 124)** Which fields must NEVER be returned in /auth/login or /auth/me user objects?
   A) name and role
   B) passwordHash and refreshTokenHash
   C) email
   D) id

**Q11. (Day 124)** What status should missing/expired JWT return?
   A) 200
   B) 400
   C) 401 Unauthorized
   D) 404

**Q12. (Day 124)** What status should valid student token hitting an admin-only endpoint return?
   A) 401
   B) 403 Forbidden
   C) 404
   D) 500

**Q13. (Day 125)** Where should the creator/owner ID of a newly created resource come from?
   A) req.body.userId
   B) req.user._id (set by protect middleware)
   C) req.query.owner
   D) Hardcoded

**Q14. (Day 125)** What status code should invalid Zod req.body return?
   A) 200
   B) 400 Bad Request
   C) 401
   D) 500

**Q15. (Day 125)** Why paginate list endpoints?
   A) Keeps memory usage and response payloads fast as data grows
   B) Required by CSS
   C) Disables SQL
   D) Avoids JWT

**Q16. (Day 126)** What should be verified at the end of Backend Sprint 1?
   A) All CRUD, Auth, RBAC, and error cases pass in Postman/tests
   B) Only CSS colors
   C) Only README
   D) Only icons

**Q17. (Day 126)** Why export a Postman collection to the repo?
   A) Enables repeatable API testing for the whole team
   B) Replaces Express
   C) Compresses images
   D) Runs Vite

**Q18. (Day 126)** What command checks if .env was accidentally tracked by Git?
   A) git ls-files
   B) npm start
   C) ls -a
   D) node -v

