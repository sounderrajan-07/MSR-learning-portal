# Day 96 Code Demos — Month 4 Major Demo & E-Commerce Deployment Review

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
