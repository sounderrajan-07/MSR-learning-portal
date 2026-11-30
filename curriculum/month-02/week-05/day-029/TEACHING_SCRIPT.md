# Teaching Script — Day 29: async/await, fetch() API & try/catch Error Handling

## Opening Hook (5 min)
"Today on Day 29, we master **async/await, fetch() API & try/catch Error Handling** — Write clean asynchronous code using async/await, call REST APIs with fetch(), check response.ok explicitly (since fetch only rejects on network failure), and handle errors with try/catch."

## Concept Walkthrough
- async functions always return a Promise; await pauses execution until a Promise settles.
- fetch() does NOT reject on HTTP 404/500 — always check if (!res.ok) throw new Error(...).
- Wrap await calls in try/catch/finally to handle errors and clean up loading states.
- Use await Promise.all([...]) inside async functions to avoid unnecessary sequential waterfalls.

## Live Coding Walkthrough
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
