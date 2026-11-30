# Solutions — Day 20: Modifying DOM Content, Attributes & Styles

### Program 1: Dark Mode Toggle with classList
```javascript
const btn = document.querySelector('#theme-btn');
btn?.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  btn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
});
```
- **Expected Output:** `Toggles .dark-theme on body and updates button label safely.`
- **Explanation:** Combines classList.toggle return boolean with safe textContent update.

### Program 2: Creating a Badge Element Safely
```javascript
const badge = document.createElement('span');
badge.className = 'pill';
badge.textContent = 'New Lesson';
badge.dataset.day = '20';
document.body.append(badge);
```
- **Expected Output:** `Appends <span class="pill" data-day="20">New Lesson</span> to body.`
- **Explanation:** Builds and mounts a DOM node without innerHTML.
