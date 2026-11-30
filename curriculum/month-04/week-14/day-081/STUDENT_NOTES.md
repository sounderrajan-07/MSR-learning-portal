# Day 81: Protected Routes Middleware & httpOnly Cookies vs Headers

**Schedule:** Month 4 • Week 14 • Day 81 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build protect() middleware to verify Bearer tokens or httpOnly cookies, load fresh user status from DB, and compare Authorization headers vs httpOnly SameSite cookies.

## 2. Key Takeaways
- protect() middleware extracts JWT from Authorization Bearer header or httpOnly cookie.
- Always re-check user existence and status (active vs suspended) in DB on protected requests.
- httpOnly + Secure + SameSite cookies protect tokens from XSS JavaScript theft.
- Return 401 Unauthorized when token is missing, expired, or invalid.

## 3. Hands-On Practice Programs
### Program 1: Extracting Bearer Token Safely
```javascript
function extractToken(req) {
  const auth = req.headers?.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  return req.cookies?.accessToken || null;
}
console.log(extractToken({ headers: { authorization: 'Bearer abc123' } }));
```
- **Expected Output:** `abc123`
- **Explanation:** Supports both Bearer headers and httpOnly cookies.

### Program 2: Secure Cookie Options
```javascript
const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: 7 * 86400 * 1000 };
console.log('httpOnly:', cookieOpts.httpOnly);
```
- **Expected Output:** `httpOnly: true`
- **Explanation:** Production cookie flags defending against XSS and CSRF.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Protected Routes & `httpOnly` Cookies
- **`protect` Middleware:** `Authorization: Bearer <token>` அல்லது `req.cookies.accessToken` எடுத்து `jwt.verify()` செய்து, DB-இல் user active-ஆ உள்ளாரா எனச் சரிபார்த்து `req.user`-இல் வைக்கும்.
- **`httpOnly` Cookie:** JS (`document.cookie`) மூலம் படிக்க முடியாது — எனவே XSS தாக்குதலிலிருந்து பாதுகாப்பானது!
