# Trainer Notes — Day 20: Modifying DOM Content, Attributes & Styles

**Schedule:** Month 1 • Week 4 • Day 20 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Update UI safely using textContent vs innerHTML (XSS prevention), manage CSS states via classList.toggle/add/remove, and read/write data-* attributes.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Use textContent for untrusted/user text to prevent Cross-Site Scripting (XSS).
- Prefer classList.add/remove/toggle with CSS classes over inline element.style mutations.
- Access HTML data-* attributes cleanly via element.dataset.
- Use document.createElement() + append() to build new DOM elements programmatically.

## Live Demo Code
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
