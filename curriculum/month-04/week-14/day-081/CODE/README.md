# Day 81 Code Demos — Protected Routes Middleware & httpOnly Cookies vs Headers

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
