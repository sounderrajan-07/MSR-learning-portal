# Day 118: Cloud Deployment (Render/Railway/Vercel + Atlas + Env)

**Schedule:** Month 5 • Week 20 • Day 118 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Deploy full-stack MERN/PostgreSQL apps to cloud platforms (Vercel, Render, Railway + Neon/Atlas), configure multi-service rewrites, CORS, serverless /tmp paths, and verify live smoke tests.

## 2. Key Takeaways
- Configure SPA fallback rewrites so direct URL refreshes on /login or /dashboard return index.html.
- Use /tmp for temporary file writes in serverless runtimes where the app directory is read-only.
- Run prisma generate during build and keep DATABASE_URL + JWT secrets in platform Env Vars.
- Always verify /api/v1/health, auth login, and browser DevTools Network tab post-deploy.

## 3. Hands-On Practice Programs
### Program 1: Vercel Multi-Service Routing Snippet
```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": { "service": "server" } },
    { "source": "/(.*)", "destination": { "service": "client" } }
  ]
}
```
- **Expected Output:** `Routes API traffic to Express and UI routes to Vite SPA.`
- **Explanation:** Mirrors production MSR Learning Portal deployment.

### Program 2: Post-Deploy Verification Checklist
```javascript
const checks = ['GET /api/v1/health -> 200', 'GET /login -> 200', 'POST /auth/login -> 200', 'CORS headers valid'];
console.log(checks.join(' | '));
```
- **Expected Output:** `GET /api/v1/health -> 200 | GET /login -> 200 | POST /auth/login -> 200 | CORS headers valid`
- **Explanation:** Essential production verification steps.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Cloud Deployment Best Practices
- **Frontend + Backend Routing:** Vercel-இல் `vercel.json` மூலம் `/api/(.*)` -> `server`, `/(.*)` -> `client` (SPA fallback).
- **Serverless Gotchas:** Read-only filesystem (`/tmp` மட்டுமே writable), `prisma generate` during build, Neon/Atlas SSL connection string in Environment Variables, and CORS whitelist!
