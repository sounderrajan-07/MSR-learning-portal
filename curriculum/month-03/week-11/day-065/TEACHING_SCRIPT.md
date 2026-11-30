# Teaching Script — Day 65: Centralized Error Handling & Async Wrappers

## Opening Hook (5 min)
"Today on Day 65, we master **Centralized Error Handling & Async Wrappers** — Eliminate repetitive try/catch blocks in Express controllers using asyncHandler(), throw structured ApiError instances, and catch all errors in one centralized errorHandler middleware."

## Concept Walkthrough
- Wrap async controllers in asyncHandler so rejected promises forward to errorHandler.
- Use a custom ApiError(statusCode, message) class for predictable operational errors.
- Register notFoundHandler and errorHandler as the very last middlewares in app.js.
- Never leak raw stack traces to clients when NODE_ENV === "production".

## Live Coding Walkthrough
### Program 1: asyncHandler & ApiError Utility
```javascript
export class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}
export const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
```
- **Expected Output:** `Forwards any thrown or rejected error straight to Express error middleware.`
- **Explanation:** Clean DRY error-handling foundation used across production Express APIs.

### Program 2: Centralized errorHandler Middleware
```javascript
export function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  res.status(status).json({ success: false, message: err.message || 'Server error' });
}
```
- **Expected Output:** `Formats every API error into a consistent JSON response.`
- **Explanation:** Last middleware in Express pipeline.
