# Day 61: Express.js Setup, Routing & Request Lifecycle

**Schedule:** Month 3 • Week 11 • Day 61 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Scaffold an Express server, parse JSON bodies with express.json(), define modular Router() endpoints, and trace the request-response middleware lifecycle.

## 2. Key Takeaways
- app.use(express.json()) is required to populate req.body for JSON requests.
- express.Router() groups related endpoints cleanly into separate route modules.
- Express matches routes in top-to-bottom registration order.
- Export app separately from app.listen() so tests and serverless runtimes can import app cleanly.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Express.js Setup & Routing
- **Express ஏன்?** Raw `node:http` routing & JSON parsing-ஐ மிக எளிதாக மாற்றும் minimal Node web framework.
- **`express.json()`:** POST/PUT body-இல் வரும் JSON-ஐ `req.body`-ஆக மாற்ற கட்டாயம் `app.use(express.json())` சேர்க்க வேண்டும்!
- **Modular `Router()`:** Routes-ஐத் தனித்தனி files-இல் (`course.routes.js`, `auth.routes.js`) பிரிக்க `express.Router()` உதவுகிறது.
