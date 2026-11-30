# Day 83: API Security: Rate Limiting, NoSQL Injection & XSS Defense

**Schedule:** Month 4 • Week 14 • Day 83 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Harden Express APIs against brute-force attacks with express-rate-limit, sanitize query operators against NoSQL injection ($gt/$ne), and prevent XSS with output encoding and CSP headers.

## 2. Key Takeaways
- Apply stricter rate limits on /auth/login, /auth/register, and /auth/forgot-password.
- Validate input types strictly (e.g. Zod z.string()) to block NoSQL $gt/$ne object injection.
- Use helmet() Content-Security-Policy and avoid dangerouslySetInnerHTML with untrusted text.
- Limit JSON body size (express.json({ limit: "2mb" })) to mitigate payload DoS attacks.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. API Security Hardening
- **Rate Limiting:** `express-rate-limit` மூலம் login endpoint-க்கு 15 நிமிடத்தில் 30 attempts என வரம்பு வையுங்கள் (Brute-force defense).
- **NoSQL Injection Defense:** `{ "email": { "$ne": null } }` போன்ற object injection வராமல் Zod string validation + input sanitization பயன்படுத்துங்கள்.
- **XSS Defense:** React JSX auto-escapes text; untrusted HTML-ஐ `innerHTML` / `dangerouslySetInnerHTML`-இல் போடாதீர்கள்.
