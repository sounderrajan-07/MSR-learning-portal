# Solutions — Day 118: Cloud Deployment (Render/Railway/Vercel + Atlas + Env)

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
