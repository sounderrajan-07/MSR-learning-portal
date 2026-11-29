# DAILY QUIZ — Day 2: HTML5 Text, Links, Images & File Paths

## Part A: Questions
1. **[MCQ]** Which HTML tag should you use for text that is genuinely important (not just visually bold)?
   - A) `<b>`  B) `<strong>`  C) `<big>`  D) `<em>`
2. **[Path Prediction]** `contact.html` is inside a `pages/` subfolder, and `logo.png` is inside `assets/` at the project root. Which `src` works inside `pages/contact.html`?
   - A) `assets/logo.png`  B) `../assets/logo.png`  C) `/pages/assets/logo.png`  D) `assets\logo.png`
3. **[True / False]** When using `target="_blank"`, adding `rel="noopener noreferrer"` improves security and privacy.
4. **[Identify the Error]** Find 2 issues in: `<img src="C:\Users\Aarav\pic.jpg">`
5. **[Short Answer]** Give 2 reasons why every meaningful `<img>` needs an `alt` attribute.

---

## Part B: Answer Key
1. **B (`<strong>`)** — Conveys semantic importance to screen readers and search engines.
2. **B (`../assets/logo.png`)** — `../` moves up from `pages/` to the root, then enters `assets/`.
3. **True** — Prevents the newly opened external tab from accessing `window.opener`.
4. (1) Uses a local Windows drive path (`C:\...`) and backslashes (`\`) instead of a relative forward-slash web path; (2) Missing `alt` attribute.
5. (1) Screen readers read `alt` aloud for visually impaired users; (2) Displayed as fallback text if the image fails to load (`404`) and helps SEO.
