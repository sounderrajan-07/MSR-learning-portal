# Day 61 Code Demos — Express.js Setup, Routing & Request Lifecycle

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
