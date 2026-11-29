# TEACHING SCRIPT — Day 2: HTML5 Text, Links, Images & File Paths

## 1. Opening & Day 1 Revision (00–15 min)
- **Ask:** *"Yesterday we built a single page. How do Amazon or Wikipedia connect thousands of pages together? And how do they show product photos?"*
- Quick check: *"What does `404` mean in the Network tab?"*

## 2. Concept Delivery (15–55 min)
- **Text Hierarchy:** Explain `<h1>`–`<h6>` as a book outline. Stress: *HTML is for meaning, CSS (Week 2) is for looks.*
- **Hyperlinks (`<a>`):** Draw a portal door on the board (`<a href="destination">Door Label</a>`). Explain `target="_blank"` + `rel="noopener noreferrer"`.
- **Images (`<img>`) & `alt`:** Ask a student to close their eyes while you describe a photo—that description is `alt` text!
- **Relative Paths Board Map:** Draw `my-site/index.html`, `my-site/assets/avatar.svg`, `my-site/pages/about.html`. Walk through `pages/about.html` → `../index.html`.

## 3. Live Coding (55–105 min)
- **Demo 1:** Build `demo-1-text-formatting/index.html` with `h1`–`h3`, `strong`, `em`, `br`, `hr`.
- **Demo 2:** Build `demo-2-multipage-links/` (`index.html` + `pages/about.html`). Deliberately mistype `pages/abut.html` to show `404` in DevTools Network tab, then fix it.
- **Demo 3:** Build `demo-3-profile-with-media/` (upgrading Day 1's Bio Card with `assets/avatar.svg`, `mailto:`, GitHub link, and `projects.html`).

## 4. Hands-On Practice & Closing (105–165 min)
- Guide students through `EXERCISES.md` (Problems 1–3). Watch for `\` vs `/` and missing `../`.
- Run `QUIZ.md` and brief `HOMEWORK.md` (which builds directly toward Friday/Saturday's Week 1 portfolio).
