# Day 65: Centralized Error Handling & Async Wrappers

**Schedule:** Month 3 • Week 11 • Day 65 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Eliminate repetitive try/catch blocks in Express controllers using asyncHandler(), throw structured ApiError instances, and catch all errors in one centralized errorHandler middleware.

## 2. Key Takeaways
- Wrap async controllers in asyncHandler so rejected promises forward to errorHandler.
- Use a custom ApiError(statusCode, message) class for predictable operational errors.
- Register notFoundHandler and errorHandler as the very last middlewares in app.js.
- Never leak raw stack traces to clients when NODE_ENV === "production".

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Centralized Error Handling
- **`asyncHandler`:** ஒவ்வொரு controller-இலும் `try/catch` எழுதாமல் async errors-ஐத் தானாக `next(err)`-க்கு அனுப்பும் wrapper.
- **`ApiError` Class:** `throw new ApiError(404, 'Lesson not found');` எனத் தெளிவான HTTP status code & message கொடுக்க உதவும்.
- **Error Middleware:** 4 arguments `(err, req, res, next)` — Production-இல் stack trace-ஐ hide செய்ய வேண்டும்!
