# Day 63 Code Demos — Middleware Architecture (Built-in, Custom, Third-Party)

### Program 1: Custom Request Timer Middleware
```javascript
export function requestTimer(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
}
```
- **Expected Output:** `Logs HTTP method, URL, status code, and latency after response finishes.`
- **Explanation:** Clean custom middleware calling next() immediately.

### Program 2: Role Guard Middleware Factory
```javascript
export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  next();
};
```
- **Expected Output:** `Blocks unauthorized roles with 403 and lets allowed roles pass.`
- **Explanation:** Higher-order middleware factory pattern.
