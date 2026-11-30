# Day 86: Axios Interceptors, Token Refresh & Global Auth State

**Schedule:** Month 4 • Week 15 • Day 86 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Implement automatic silent JWT refresh in Axios response interceptors when a 401 occurs, preventing concurrent duplicate refresh calls with a shared refreshPromise.

## 2. Key Takeaways
- Axios response interceptors catch 401 errors globally to refresh expired Access Tokens.
- Mark retried requests with _retry = true so a failing refresh never loops infinitely.
- Share one in-flight refreshPromise when multiple parallel requests hit 401 simultaneously.
- If refresh itself fails, clear auth state and redirect cleanly to /login.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Axios Interceptors & Silent Token Refresh
- **401 Auto-Refresh:** Access Token 15 நிமிடத்தில் expire ஆனதும் API `401` தரும். Axios Response Interceptor தானாக `POST /auth/refresh` அழைத்து, புதிய token பெற்று, நின்ற request-ஐ மீண்டும் (retry) இயக்கும்!
- **`_retry` Flag:** Infinite loop ஆகாமல் தடுக்க `originalRequest._retry = true` அவசியம்.
