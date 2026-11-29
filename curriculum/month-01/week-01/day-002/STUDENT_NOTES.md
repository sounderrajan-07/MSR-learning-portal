# STUDENT NOTES — Day 2: HTML5 Text, Links, Images & File Paths

- **Month / Week / Day:** Month 1 | Week 1 | Day 2
- **Topic:** Text Hierarchy, Semantic Formatting, Hyperlinks (`<a>`), Images (`<img>`) & File Paths
- **Difficulty:** Absolute Beginner
- **Prerequisites:** Day 1 (HTML5 Boilerplate, Live Server, DevTools)

---

## 1. What You Will Learn Today
- Organize text with `<h1>`–`<h6>`, `<p>`, `<strong>`, `<em>`, `<br />`, and `<hr />`.
- Connect multiple HTML pages using `<a>` and relative file paths (`./` and `../`).
- Open external websites safely in a new tab.
- Embed images with `<img>` and meaningful `alt` text.
- Debug broken links and images (`404`) in Chrome DevTools.

---

## 2. Quick Recap from Day 1
- `<head>` stores invisible settings (`<title>`). `<body>` stores visible content.
- Always preview files via **Live Server** (`http://127.0.0.1:5500/...`) and use `F12` → **Network** to check `200 OK` vs `404 Not Found`.

---

## 3. Core Concepts Explained

### A. Headings & Semantic Text
- `<h1>` is your main page title (use **one** per page). `<h2>`–`<h6>` are subheadings in order—don't skip levels just to change font size.
- `<strong>text</strong>`: Important text (bold).
- `<em>text</em>`: Emphasized text (italic).
- `<br />`: Single line break (e.g., address lines).
- `<hr />`: Horizontal divider line between sections.

### B. Hyperlinks (`<a>`)
```html
<!-- Internal page link -->
<a href="about.html">About Me</a>

<!-- External link (opens safely in a new tab) -->
<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
  MDN Docs
</a>

<!-- Email link -->
<a href="mailto:student@example.com">Send Email</a>
```

### C. Images (`<img>`)
```html
<img
  src="./assets/avatar.svg"
  alt="Aarav Patel developer avatar"
  width="150"
  height="150"
/>
```
- `src`: Where the image file lives.
- `alt`: Describes the image for screen readers, Google SEO, and when an image fails to load.

### D. File Paths Cheat Sheet
Suppose your project looks like this:
```text
my-site/
├── index.html
├── assets/
│   └── avatar.svg
└── pages/
    └── about.html
```
- From `index.html` to `about.html`: `href="pages/about.html"`
- From `index.html` to `avatar.svg`: `src="assets/avatar.svg"`
- From `pages/about.html` back to `index.html`: `href="../index.html"` (`../` means go **up** one folder)
- From `pages/about.html` to `avatar.svg`: `src="../assets/avatar.svg"`

---

## 4. Watch Out! Common Mistakes
1. Using backslashes (`assets\avatar.svg`) instead of forward slashes (`assets/avatar.svg`).
2. Using local drive paths (`C:\Users\...`) — always use relative paths inside your project folder.
3. Forgetting `../` when linking from a subfolder back to `index.html`.
4. Leaving `alt` missing on important images.
5. Using `target="_blank"` without `rel="noopener noreferrer"`.

---

## 5. Daily Recap
- **Memorize:** `<a>` (`href`, `target="_blank"`, `rel="noopener noreferrer"`), `<img>` (`src`, `alt`), `../` (parent folder).
- **Understand:** Why semantic tags (`<h1>`–`<h6>`, `<strong>`, `<em>`, `alt`) matter for accessibility and SEO, and how relative paths resolve from the *current* file's location.

---

## 6. Official Resources
- [MDN: Creating Hyperlinks](https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML/Creating_hyperlinks)
- [MDN: Images in HTML](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML)
