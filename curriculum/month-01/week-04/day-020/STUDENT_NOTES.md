# Day 20: Modifying DOM Content, Attributes & Styles

**Schedule:** Month 1 • Week 4 • Day 20 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Update UI safely using textContent vs innerHTML (XSS prevention), manage CSS states via classList.toggle/add/remove, and read/write data-* attributes.

## 2. Key Takeaways
- Use textContent for untrusted/user text to prevent Cross-Site Scripting (XSS).
- Prefer classList.add/remove/toggle with CSS classes over inline element.style mutations.
- Access HTML data-* attributes cleanly via element.dataset.
- Use document.createElement() + append() to build new DOM elements programmatically.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. DOM Content, Attributes & classList
- **`textContent` vs `innerHTML`:** User input-ஐக் காட்ட எப்போதும் **`textContent`** பயன்படுத்தவும் (XSS தாக்குதலைத் தடுக்கும்). HTML tags தேவைப்படும்போது மட்டுமே trusted string-க்கு `innerHTML`.
- **`classList` API:** Inline `element.style`-க்குப் பதிலாக `el.classList.add('active')`, `remove()`, `toggle('dark')` பயன்படுத்துவது சுத்தமான நடைமுறை.
- **Attributes & `dataset`:** `img.setAttribute('alt', 'Logo')` மற்றும் `data-id="42"` மதிப்பை `el.dataset.id` மூலம் படிக்கலாம்.
