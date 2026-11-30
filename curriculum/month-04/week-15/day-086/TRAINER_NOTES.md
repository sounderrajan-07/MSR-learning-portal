# Trainer Notes — Day 86: Axios Interceptors, Token Refresh & Global Auth State

**Schedule:** Month 4 • Week 15 • Day 86 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Implement automatic silent JWT refresh in Axios response interceptors when a 401 occurs, preventing concurrent duplicate refresh calls with a shared refreshPromise.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Axios response interceptors catch 401 errors globally to refresh expired Access Tokens.
- Mark retried requests with _retry = true so a failing refresh never loops infinitely.
- Share one in-flight refreshPromise when multiple parallel requests hit 401 simultaneously.
- If refresh itself fails, clear auth state and redirect cleanly to /login.

## Live Demo Code
### Program 1: Single-Flight Silent Refresh Interceptor
```javascript
let refreshPromise = null;
// On 401 & !original._retry:
// original._retry = true;
// refreshPromise = refreshPromise || api.post('/auth/refresh').finally(() => { refreshPromise = null; });
// await refreshPromise; return api(original);
```
- **Expected Output:** `Queues parallel 401 requests behind a single /auth/refresh call.`
- **Explanation:** Prevents race conditions when 3 dashboard APIs expire simultaneously.

### Program 2: Auth Error Extractor
```javascript
const getErrMsg = (err) => err?.response?.data?.message || err?.message || 'Request failed';
console.log(getErrMsg({ response: { data: { message: 'Token expired' } } }));
```
- **Expected Output:** `Token expired`
- **Explanation:** Normalizes Axios error messages for toast notifications.
