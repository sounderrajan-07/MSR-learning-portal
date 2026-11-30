# Trainer Notes — Day 135: Production Cloud Deployment (Frontend, Backend & Atlas)

**Schedule:** Month 6 • Week 23 • Day 135 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Deploy the Capstone to production (Vercel + Neon PostgreSQL / MongoDB Atlas), configure all environment variables, seed production data safely, and verify live HTTPS flows.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Provision separate production DB credentials (never reuse local dev databases).
- Push schema/migrations and seed essential initial data before opening to users.
- Verify direct URL refreshes, API auth, and file/third-party integrations on the live HTTPS URL.
- Inspect Vercel/cloud runtime logs right after launch.

## Live Demo Code
### Program 1: Production Env Checklist
```javascript
const requiredProdEnv = ['DATABASE_URL', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET', 'CLIENT_URL'];
console.log('Required Env Keys:', requiredProdEnv.length);
```
- **Expected Output:** `Required Env Keys: 4`
- **Explanation:** Core secrets required for every production MERN deployment.

### Program 2: Live Smoke Test Runner
```javascript
// Verify: GET /api/v1/health === 200, GET /login === 200, POST /api/v1/auth/login === 200
```
- **Expected Output:** `Confirms live frontend, routing, API, and DB all work together.`
- **Explanation:** Final verification after every production deploy.
