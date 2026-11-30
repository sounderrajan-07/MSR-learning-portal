# Day 29: async/await, fetch() API & try/catch Error Handling

**Schedule:** Month 2 • Week 5 • Day 29 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Write clean asynchronous code using async/await, call REST APIs with fetch(), check response.ok explicitly (since fetch only rejects on network failure), and handle errors with try/catch.

## 2. Key Takeaways
- async functions always return a Promise; await pauses execution until a Promise settles.
- fetch() does NOT reject on HTTP 404/500 — always check if (!res.ok) throw new Error(...).
- Wrap await calls in try/catch/finally to handle errors and clean up loading states.
- Use await Promise.all([...]) inside async functions to avoid unnecessary sequential waterfalls.

## 3. Hands-On Practice Programs
### Program 1: Safe JSON Fetch Helper
```javascript
async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
console.log(typeof fetchJson);
```
- **Expected Output:** `function`
- **Explanation:** Checks res.ok before parsing JSON so HTTP errors are caught properly.

### Program 2: try/catch/finally Async Flow
```javascript
async function loadProfile() {
  let loading = true;
  try {
    const data = await Promise.resolve({ name: 'MSR Student' });
    console.log('Loaded:', data.name);
  } catch (err) {
    console.error(err.message);
  } finally {
    loading = false;
  }
}
loadProfile();
```
- **Expected Output:** `Loaded: MSR Student`
- **Explanation:** Ensures loading flag is reset in finally regardless of success or error.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. `async`/`await` & `fetch()` API
- **`async`/`await`:** Promise chaining-ஐ விடப் படிக்க எளிதானது. `await` ஒரு `async` function-க்குள் மட்டுமே வேலை செய்யும்.
- **`fetch()` Gotcha:** Server `404` அல்லது `500` கொடுத்தாலும் `fetch()` reject ஆகாது! எனவே கட்டாயம் `if (!res.ok) throw new Error(...)` சரிபார்க்க வேண்டும்.
- **`try / catch / finally`:** Network error-ஐப் பிடிக்க `catch`, loading spinner-ஐ நிறுத்த `finally` பயன்படுத்தவும்.
