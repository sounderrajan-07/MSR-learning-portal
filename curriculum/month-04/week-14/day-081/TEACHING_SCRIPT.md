# Teaching Script — Day 81: Protected Routes Middleware & httpOnly Cookies vs Headers

## Opening Hook (5 min)
"Today on Day 81, we master **Protected Routes Middleware & httpOnly Cookies vs Headers** — Build protect() middleware to verify Bearer tokens or httpOnly cookies, load fresh user status from DB, and compare Authorization headers vs httpOnly SameSite cookies."

## Concept Walkthrough
- protect() middleware extracts JWT from Authorization Bearer header or httpOnly cookie.
- Always re-check user existence and status (active vs suspended) in DB on protected requests.
- httpOnly + Secure + SameSite cookies protect tokens from XSS JavaScript theft.
- Return 401 Unauthorized when token is missing, expired, or invalid.

## Live Coding Walkthrough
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
