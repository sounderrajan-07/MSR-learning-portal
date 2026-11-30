# Day 86 Code Demos — Axios Interceptors, Token Refresh & Global Auth State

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
