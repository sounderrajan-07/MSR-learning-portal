# Day 23: JSON & Browser Storage (localStorage / sessionStorage)

**Schedule:** Month 1 • Week 4 • Day 23 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Serialize and parse objects with JSON.stringify() and JSON.parse(), persist user preferences and app state in localStorage vs sessionStorage, and handle malformed JSON safely.

## 2. Key Takeaways
- Web Storage (localStorage/sessionStorage) stores only string key-value pairs (~5MB limit).
- Use JSON.stringify() before saving objects/arrays and JSON.parse() when reading them back.
- Always wrap JSON.parse() in try/catch to guard against corrupted storage data.
- Never store sensitive secrets or unencrypted passwords in localStorage.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. JSON & Browser Storage
- **JSON (`stringify` & `parse`):** `localStorage` string மட்டுமே சேமிக்கும்! எனவே Array/Object-ஐச் சேமிக்க `JSON.stringify(data)` மற்றும் திரும்பப் பெற `JSON.parse(raw)` அவசியம்.
- **`localStorage` vs `sessionStorage`:**
  - `localStorage`: Browser மூடினாலும் data அழியாது (Theme, Todo list).
  - `sessionStorage`: Tab மூடியதும் data அழிந்துவிடும் (Temporary form draft).
- **Safe Parse:** Corrupted JSON வந்தால் crash ஆகாமல் `try { JSON.parse(raw) } catch { return []; }` எழுதவும்.
