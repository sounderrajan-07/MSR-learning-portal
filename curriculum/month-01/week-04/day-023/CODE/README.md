# Day 23 Code Demos — JSON & Browser Storage (localStorage / sessionStorage)

### Program 1: Safe Save & Load Helper for localStorage
```javascript
function loadState(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
```
- **Expected Output:** `Safely persists and restores JSON arrays/objects without crashing on invalid JSON.`
- **Explanation:** Production-safe wrapper around localStorage + JSON.

### Program 2: Persisting Theme Preference
```javascript
localStorage.setItem('msr_theme', 'dark');
const savedTheme = localStorage.getItem('msr_theme') || 'light';
console.log('Active theme:', savedTheme);
```
- **Expected Output:** `Active theme: dark`
- **Explanation:** Stores and reads a simple string preference.
