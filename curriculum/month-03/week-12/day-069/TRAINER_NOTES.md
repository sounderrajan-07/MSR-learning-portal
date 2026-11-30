# Trainer Notes — Day 69: CORS, Security Headers (helmet) & Logging (morgan)

**Schedule:** Month 3 • Week 12 • Day 69 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Understand Same-Origin Policy & CORS preflight (OPTIONS), configure allowed origins with credentials, harden headers with helmet(), and log HTTP traffic with morgan.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- CORS is enforced by browsers; configure exact allowed origins instead of wildcard * when credentials: true.
- helmet() adds essential HTTP security headers in one line.
- Use morgan("dev") in development and concise structured logs in production.
- Never use origin: "*" alongside credentials: true (browsers reject it).

## Live Demo Code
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
