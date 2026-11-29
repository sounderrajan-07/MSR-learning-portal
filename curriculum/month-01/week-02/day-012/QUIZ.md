# DAILY QUIZ — Day 12: Mini Project Lab (`P01` Portfolio)

## Part A: Questions
1. **[MCQ]** Which combination best builds a modern portfolio's navbar AND project card gallery?
   - A) `<table>` for both  B) Flexbox for navbar + CSS Grid (`auto-fit, minmax`) for project cards  C) Inline `style=""` only  D) `position: fixed` on every card
2. **[True / False]** Testing your portfolio at `375px` width in Chrome DevTools Device Toolbar ensures mobile users won't see horizontal scrollbars.
3. **[Identify the Error]** A portfolio's `styles.css` loads on `index.html` (`200 OK`), but `pages/contact.html` has no styling (`404` on `css/styles.css`). Why?
4. **[MCQ]** Which CSS rule prevents `padding` from increasing an element's total declared `width`?
   - A) `display: block;`  B) `box-sizing: border-box;`  C) `margin: 0 auto;`  D) `z-index: 10;`
5. **[Short Answer]** List 3 checks you should run before deploying a portfolio to GitHub Pages.

## Part B: Answer Key
1. **B** — Flexbox handles 1D navbar alignment; CSS Grid handles 2D card grids.
2. **True**
3. `pages/contact.html` is inside `pages/`, so it must use `href="../css/styles.css"`.
4. **B (`box-sizing: border-box;`)**
5. (1) Zero `404`s in DevTools Network tab; (2) Zero horizontal overflow at `375px`; (3) Lighthouse Accessibility & SEO >= 90 (and `.gitignore` + `README.md` in Git).
