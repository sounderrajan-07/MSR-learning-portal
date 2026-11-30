# Quiz — Day 118: Cloud Deployment (Render/Railway/Vercel + Atlas + Env)

**Q1.** Which directory is writable in Vercel Serverless Functions?
   A) ./uploads
   B) /tmp
   C) /var/www
   D) /etc

**Q2.** Why do SPAs need a rewrite from /(.*) to /index.html?
   A) So refreshing nested routes like /student/dashboard does not 404
   B) To speed up images
   C) To hash passwords
   D) To run Redis

**Q3.** Where should production DATABASE_URL and JWT secrets be configured?
   A) Committed in .env
   B) In Vercel/Render Environment Variables dashboard
   C) In index.html
   D) In CSS

**Q4.** What does postinstall: "prisma generate" ensure during cloud builds?
   A) Prisma Client binary matches the cloud Linux runtime
   B) Seeds 1000 users
   C) Starts React
   D) Deletes DB

**Q5.** Why test /api/v1/health immediately after deployment?
   A) Quickly confirms the API runtime boots cleanly
   B) Clears cache
   C) Uploads files
   D) Styles navbar

---
## Answer Key
- **Q1:** B (/tmp)
- **Q2:** A (So refreshing nested routes like /student/dashboard does not 404)
- **Q3:** B (In Vercel/Render Environment Variables dashboard)
- **Q4:** A (Prisma Client binary matches the cloud Linux runtime)
- **Q5:** A (Quickly confirms the API runtime boots cleanly)
