# Teaching Script — Day 83: API Security: Rate Limiting, NoSQL Injection & XSS Defense

## Opening Hook (5 min)
"Today on Day 83, we master **API Security: Rate Limiting, NoSQL Injection & XSS Defense** — Harden Express APIs against brute-force attacks with express-rate-limit, sanitize query operators against NoSQL injection ($gt/$ne), and prevent XSS with output encoding and CSP headers."

## Concept Walkthrough
- Apply stricter rate limits on /auth/login, /auth/register, and /auth/forgot-password.
- Validate input types strictly (e.g. Zod z.string()) to block NoSQL $gt/$ne object injection.
- Use helmet() Content-Security-Policy and avoid dangerouslySetInnerHTML with untrusted text.
- Limit JSON body size (express.json({ limit: "2mb" })) to mitigate payload DoS attacks.

## Live Coding Walkthrough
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
