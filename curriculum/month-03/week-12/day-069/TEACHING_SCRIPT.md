# Teaching Script — Day 69: CORS, Security Headers (helmet) & Logging (morgan)

## Opening Hook (5 min)
"Today on Day 69, we master **CORS, Security Headers (helmet) & Logging (morgan)** — Understand Same-Origin Policy & CORS preflight (OPTIONS), configure allowed origins with credentials, harden headers with helmet(), and log HTTP traffic with morgan."

## Concept Walkthrough
- CORS is enforced by browsers; configure exact allowed origins instead of wildcard * when credentials: true.
- helmet() adds essential HTTP security headers in one line.
- Use morgan("dev") in development and concise structured logs in production.
- Never use origin: "*" alongside credentials: true (browsers reject it).

## Live Coding Walkthrough
### Program 1: Multi-Origin CORS Whitelist
```javascript
const allowed = ['http://localhost:5173', 'https://msr-learning-portal.vercel.app'];
const corsOptions = {
  origin: (origin, cb) => (!origin || allowed.includes(origin) ? cb(null, true) : cb(new Error('CORS blocked'))),
  credentials: true,
};
console.log('CORS whitelist configured for', allowed.length, 'origins');
```
- **Expected Output:** `CORS whitelist configured for 2 origins`
- **Explanation:** Safely allows credentials across local dev and production Vercel domain.

### Program 2: Security & Logging Middleware Order
```javascript
// app.use(helmet());
// app.use(cors(corsOptions));
// app.use(morgan('dev'));
```
- **Expected Output:** `Applies security headers, CORS, and HTTP logging before routes.`
- **Explanation:** Standard Express app.js security stack.
