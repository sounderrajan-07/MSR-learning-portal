# Trainer Notes — Day 61: Express.js Setup, Routing & Request Lifecycle

**Schedule:** Month 3 • Week 11 • Day 61 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Scaffold an Express server, parse JSON bodies with express.json(), define modular Router() endpoints, and trace the request-response middleware lifecycle.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- app.use(express.json()) is required to populate req.body for JSON requests.
- express.Router() groups related endpoints cleanly into separate route modules.
- Express matches routes in top-to-bottom registration order.
- Export app separately from app.listen() so tests and serverless runtimes can import app cleanly.

## Live Demo Code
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
