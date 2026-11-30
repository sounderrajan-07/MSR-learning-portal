# Teaching Script — Day 63: Middleware Architecture (Built-in, Custom, Third-Party)

## Opening Hook (5 min)
"Today on Day 63, we master **Middleware Architecture (Built-in, Custom, Third-Party)** — Understand the (req, res, next) middleware pipeline in Express, write custom auth/logging middleware, and distinguish app-level vs route-level middleware."

## Concept Walkthrough
- Middleware functions receive (req, res, next) and must either send a response or call next().
- Attach request-scoped data like req.user inside auth middleware for downstream controllers.
- Apply route-level middleware (protect, validate) only to routes that need it.
- Error-handling middleware is identified by having 4 parameters: (err, req, res, next).

## Live Coding Walkthrough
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
