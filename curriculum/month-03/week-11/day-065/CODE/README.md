# Day 65 Code Demos — Centralized Error Handling & Async Wrappers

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
