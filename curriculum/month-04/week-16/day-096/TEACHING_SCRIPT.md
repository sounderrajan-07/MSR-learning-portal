# Teaching Script — Day 96: Month 4 Major Demo & E-Commerce Deployment Review

## Opening Hook (5 min)
"Today on Day 96, we master **Month 4 Major Demo & E-Commerce Deployment Review** — Deploy P14 Full MERN E-Commerce to Vercel + Cloud DB, verify production environment variables, run live smoke tests, and present the Month 4 architecture walkthrough."

## Concept Walkthrough
- Verify all production environment variables (DATABASE_URL, JWT secrets, CLIENT_URL) are set.
- Run post-deploy smoke tests against /api/v1/health, /login, and /products.
- Be ready to explain DB schema, JWT auth flow, and server-side checkout security in interviews.
- Tag a clean release commit on GitHub with a clear README.

## Live Coding Walkthrough
### Program 1: Post-Deploy Smoke Check
```javascript
async function smokeCheck(baseUrl) {
  const res = await fetch(`${baseUrl}/api/v1/health`);
  console.log('Health:', res.status, res.ok);
}
console.log(typeof smokeCheck);
```
- **Expected Output:** `function`
- **Explanation:** Automates live deployment health verification.

### Program 2: Architecture Summary Log
```javascript
console.log('MERN E-Commerce: React+Vite -> Express REST+JWT -> Cloud PostgreSQL/MongoDB');
```
- **Expected Output:** `MERN E-Commerce: React+Vite -> Express REST+JWT -> Cloud PostgreSQL/MongoDB`
- **Explanation:** Full-stack data flow summary.
