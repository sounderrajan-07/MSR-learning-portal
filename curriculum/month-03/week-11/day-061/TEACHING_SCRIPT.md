# Teaching Script — Day 61: Express.js Setup, Routing & Request Lifecycle

## Opening Hook (5 min)
"Today on Day 61, we master **Express.js Setup, Routing & Request Lifecycle** — Scaffold an Express server, parse JSON bodies with express.json(), define modular Router() endpoints, and trace the request-response middleware lifecycle."

## Concept Walkthrough
- app.use(express.json()) is required to populate req.body for JSON requests.
- express.Router() groups related endpoints cleanly into separate route modules.
- Express matches routes in top-to-bottom registration order.
- Export app separately from app.listen() so tests and serverless runtimes can import app cleanly.

## Live Coding Walkthrough
### Program 1: Express Health & Modular Router
```javascript
import express from 'express';
const app = express();
app.use(express.json());
app.get('/api/v1/health', (_req, res) => res.json({ success: true }));
export default app;
```
- **Expected Output:** `Creates an Express app ready for local listen or serverless export.`
- **Explanation:** Separates app creation from server.listen().

### Program 2: Modular Course Router
```javascript
import { Router } from 'express';
const router = Router();
router.get('/', (_req, res) => res.json({ courses: [] }));
export default router;
```
- **Expected Output:** `Mountable router for /api/v1/courses.`
- **Explanation:** Keeps route definitions modular.
