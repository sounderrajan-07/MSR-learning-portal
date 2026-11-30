# Trainer Notes — Day 134: Security Hardening & Performance Optimization

**Schedule:** Month 6 • Week 23 • Day 134 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Conduct a pre-launch security & performance audit: helmet, strict CORS, rate limiting, compression, DB indexes, React lazy code-splitting, and Lighthouse checks.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Enable gzip/brotli compression and React.lazy() route code-splitting for faster initial load.
- Verify DB indexes exist on every foreign key, slug, and frequent filter column.
- Audit helmet, CORS origins, rate limiters, and production error masking.
- Run Chrome Lighthouse to verify Performance, Accessibility, Best Practices, and SEO scores.

## Live Demo Code
### Program 1: React.lazy Route Code Splitting
```jsx
import { lazy, Suspense } from 'react';
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
// Wrap in <Suspense fallback={<PageLoader />}><AdminDashboard /></Suspense>
```
- **Expected Output:** `Splits heavy Admin bundle out of initial student page load.`
- **Explanation:** Reduces initial JS download size significantly.

### Program 2: Production Error Masking Check
```javascript
const isProd = process.env.NODE_ENV === 'production';
const payload = { success: false, message: 'Server error', ...(isProd ? {} : { stack: 'trace' }) };
console.log(payload);
```
- **Expected Output:** `Omits stack trace when NODE_ENV === "production".`
- **Explanation:** Prevents leaking internal code paths.
