# Trainer Notes — Day 65: Centralized Error Handling & Async Wrappers

**Schedule:** Month 3 • Week 11 • Day 65 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Eliminate repetitive try/catch blocks in Express controllers using asyncHandler(), throw structured ApiError instances, and catch all errors in one centralized errorHandler middleware.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Wrap async controllers in asyncHandler so rejected promises forward to errorHandler.
- Use a custom ApiError(statusCode, message) class for predictable operational errors.
- Register notFoundHandler and errorHandler as the very last middlewares in app.js.
- Never leak raw stack traces to clients when NODE_ENV === "production".

## Live Demo Code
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
