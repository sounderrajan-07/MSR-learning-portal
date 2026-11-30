# Trainer Notes — Day 118: Cloud Deployment (Render/Railway/Vercel + Atlas + Env)

**Schedule:** Month 5 • Week 20 • Day 118 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Deploy full-stack MERN/PostgreSQL apps to cloud platforms (Vercel, Render, Railway + Neon/Atlas), configure multi-service rewrites, CORS, serverless /tmp paths, and verify live smoke tests.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Configure SPA fallback rewrites so direct URL refreshes on /login or /dashboard return index.html.
- Use /tmp for temporary file writes in serverless runtimes where the app directory is read-only.
- Run prisma generate during build and keep DATABASE_URL + JWT secrets in platform Env Vars.
- Always verify /api/v1/health, auth login, and browser DevTools Network tab post-deploy.

## Live Demo Code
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
