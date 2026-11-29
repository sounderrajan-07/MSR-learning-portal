# STUDENT NOTES — Day 5: Multimedia, SEO Meta Tags & Accessibility Basics

- **Month / Week / Day:** Month 1 | Week 1 | Day 5
- **Topic:** `<figure>`, `<audio>`, `<video>`, `<iframe>`, SEO `<meta>` & Open Graph, Accessibility (`a11y`)
- **Difficulty:** Beginner
- **Prerequisites:** Days 1–4

---

## 1. What You Will Learn Today
- Pair images with captions using `<figure>` and `<figcaption>`.
- Embed `<audio>`, `<video>`, and `<iframe>` safely.
- Add SEO `<meta name="description">` and Open Graph (`og:`) tags in `<head>`.
- Make sites keyboard- and screen-reader-friendly, and audit them in **Chrome DevTools Lighthouse**.

---

## 2. Key Syntax Snippets
```html
<!-- SEO & Social Preview in <head> -->
<meta name="description" content="Portfolio of Aarav Patel, MERN Stack Developer." />
<meta property="og:title" content="Aarav Patel | MERN Developer" />
<meta property="og:description" content="Explore my Week 1–24 full-stack projects." />

<!-- Figure + Caption -->
<figure>
  <img src="./assets/avatar.svg" alt="Aarav Patel avatar" width="120" height="120" />
  <figcaption>Aarav Patel — MERN Cohort 2026</figcaption>
</figure>
```

---

## 3. Accessibility Quick Checklist
1. `<html lang="en">` is set.
2. Every `<img>` has meaningful `alt` text.
3. Every `<input>` has a paired `<label for="...">`.
4. Every `<iframe>` has a `title="..."`.
5. Links describe their destination (never `"Click here"`).
6. You can navigate the entire page using only **`Tab`** and **`Enter`**.

---

## 4. Official Resources
- [MDN: Accessibility](https://developer.mozilla.org/en-US/docs/Learn/Accessibility)
- [Chrome DevTools Lighthouse](https://developer.chrome.com/docs/lighthouse/overview/)
