# Trainer Notes — Day 23: JSON & Browser Storage (localStorage / sessionStorage)

**Schedule:** Month 1 • Week 4 • Day 23 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Serialize and parse objects with JSON.stringify() and JSON.parse(), persist user preferences and app state in localStorage vs sessionStorage, and handle malformed JSON safely.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Web Storage (localStorage/sessionStorage) stores only string key-value pairs (~5MB limit).
- Use JSON.stringify() before saving objects/arrays and JSON.parse() when reading them back.
- Always wrap JSON.parse() in try/catch to guard against corrupted storage data.
- Never store sensitive secrets or unencrypted passwords in localStorage.

## Live Demo Code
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
