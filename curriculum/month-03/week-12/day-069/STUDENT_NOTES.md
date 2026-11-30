# Day 69: CORS, Security Headers (helmet) & Logging (morgan)

**Schedule:** Month 3 • Week 12 • Day 69 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Understand Same-Origin Policy & CORS preflight (OPTIONS), configure allowed origins with credentials, harden headers with helmet(), and log HTTP traffic with morgan.

## 2. Key Takeaways
- CORS is enforced by browsers; configure exact allowed origins instead of wildcard * when credentials: true.
- helmet() adds essential HTTP security headers in one line.
- Use morgan("dev") in development and concise structured logs in production.
- Never use origin: "*" alongside credentials: true (browsers reject it).

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. CORS, Helmet & Morgan
- **CORS:** Frontend (`localhost:5173`) Backend (`localhost:5000`)-ஐ அழைக்கும்போது Browser பாதுகாப்புக்காக CORS header-ஐச் சரிபார்க்கும். `cors({ origin: env.clientUrl, credentials: true })` கொடுக்க வேண்டும்.
- **`helmet()`:** Clickjacking, MIME-sniffing போன்றவற்றைத் தடுக்க security headers சேர்க்கும்.
- **`morgan('dev')`:** ஒவ்வொரு API request-இன் method, URL, status, response time-ஐ console-இல் log செய்யும்.
