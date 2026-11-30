# Teaching Script — Day 120: Month 5 Major Lab: Dockerized MERN + CI/CD + AI Endpoint

## Opening Hook (5 min)
"Today on Day 120, we master **Month 5 Major Lab: Dockerized MERN + CI/CD + AI Endpoint** — Complete P19: package a full-stack TypeScript/MERN app with Docker + docker-compose.yml, GitHub Actions CI (lint, test, build), Redis caching, and a rate-limited Gemini AI study-helper endpoint."

## Concept Walkthrough
- Unifies Month 5 skills: Redis, Testing, TypeScript, Docker Compose, CI/CD, and AI APIs.
- Verify docker compose up --build runs cleanly locally.
- Verify GitHub Actions CI passes all build and test steps.
- Verify AI endpoint requires JWT auth and hides API keys on the server.

## Live Coding Walkthrough
### Program 1: Protected AI Route Chain
```javascript
// router.post('/ai/explain', protect, authLimiter, validateBody(promptSchema), explainTopic);
```
- **Expected Output:** `Secures AI endpoint with auth, rate limit, and Zod validation.`
- **Explanation:** Production-ready middleware chain for AI routes.

### Program 2: Healthcheck with Dependency Status
```javascript
const health = { ok: true, db: 'connected', cache: 'ready', uptimeSec: Math.round(process.uptime()) };
console.log(health);
```
- **Expected Output:** `Reports API, DB, and cache readiness for Docker/cloud healthchecks.`
- **Explanation:** Useful for container orchestrators and monitoring.
