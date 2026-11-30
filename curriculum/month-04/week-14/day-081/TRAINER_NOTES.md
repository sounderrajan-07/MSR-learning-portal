# Trainer Notes — Day 81: Protected Routes Middleware & httpOnly Cookies vs Headers

**Schedule:** Month 4 • Week 14 • Day 81 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build protect() middleware to verify Bearer tokens or httpOnly cookies, load fresh user status from DB, and compare Authorization headers vs httpOnly SameSite cookies.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- protect() middleware extracts JWT from Authorization Bearer header or httpOnly cookie.
- Always re-check user existence and status (active vs suspended) in DB on protected requests.
- httpOnly + Secure + SameSite cookies protect tokens from XSS JavaScript theft.
- Return 401 Unauthorized when token is missing, expired, or invalid.

## Live Demo Code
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
