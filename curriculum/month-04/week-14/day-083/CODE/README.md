# Day 83 Code Demos — API Security: Rate Limiting, NoSQL Injection & XSS Defense

### Program 1: Auth Rate Limiter Config
```javascript
import rateLimit from 'express-rate-limit';
export const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true });
console.log(typeof authLimiter);
```
- **Expected Output:** `function`
- **Explanation:** Throttles brute-force login/OTP attempts.

### Program 2: Stripping Mongo $ Operators
```javascript
function sanitizeObj(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !k.startsWith('$') && !k.includes('.')));
}
console.log(sanitizeObj({ email: 'a@b.com', $ne: 1 }));
```
- **Expected Output:** `{ email: 'a@b.com' }`
- **Explanation:** Removes dangerous $ operators from user payloads.
