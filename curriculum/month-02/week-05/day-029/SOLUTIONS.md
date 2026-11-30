# Solutions — Day 29: async/await, fetch() API & try/catch Error Handling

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
