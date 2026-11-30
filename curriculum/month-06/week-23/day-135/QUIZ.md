# Quiz — Day 135: Production Cloud Deployment (Frontend, Backend & Atlas)

**Q1.** What should you do right after deploying to Vercel?
   A) Assume it works without checking
   B) Test /api/v1/health, direct route refresh (/login), and live login/CRUD
   C) Delete GitHub repo
   D) Share .env

**Q2.** Why use separate databases for local dev and production?
   A) Prevents test/seed resets from corrupting real user data
   B) Required by HTML
   C) Faster CSS
   D) Smaller JSON

**Q3.** What happens if JWT_ACCESS_SECRET is weak or default in production?
   A) Attackers could forge valid JWT tokens
   B) Faster login
   C) Better SEO
   D) Nothing

**Q4.** Why verify direct browser refresh on /dashboard after deploying?
   A) Confirms SPA rewrite rules serve index.html cleanly
   B) Clears cookies
   C) Tests bcrypt
   D) Minifies JS

**Q5.** Where do you inspect serverless runtime errors on Vercel?
   A) Vercel Dashboard -> Deployments -> Logs / Functions
   B) package.json
   C) index.html
   D) CSS

---
## Answer Key
- **Q1:** B (Test /api/v1/health, direct route refresh (/login), and live login/CRUD)
- **Q2:** A (Prevents test/seed resets from corrupting real user data)
- **Q3:** A (Attackers could forge valid JWT tokens)
- **Q4:** A (Confirms SPA rewrite rules serve index.html cleanly)
- **Q5:** A (Vercel Dashboard -> Deployments -> Logs / Functions)
