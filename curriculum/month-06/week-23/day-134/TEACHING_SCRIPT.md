# Teaching Script — Day 134: Security Hardening & Performance Optimization

## Opening Hook (5 min)
"Today on Day 134, we master **Security Hardening & Performance Optimization** — Conduct a pre-launch security & performance audit: helmet, strict CORS, rate limiting, compression, DB indexes, React lazy code-splitting, and Lighthouse checks."

## Concept Walkthrough
- Enable gzip/brotli compression and React.lazy() route code-splitting for faster initial load.
- Verify DB indexes exist on every foreign key, slug, and frequent filter column.
- Audit helmet, CORS origins, rate limiters, and production error masking.
- Run Chrome Lighthouse to verify Performance, Accessibility, Best Practices, and SEO scores.

## Live Coding Walkthrough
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
