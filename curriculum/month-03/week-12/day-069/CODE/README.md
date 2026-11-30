# Day 69 Code Demos — CORS, Security Headers (helmet) & Logging (morgan)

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
