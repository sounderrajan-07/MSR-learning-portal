# SLIDES — Day 2: HTML5 Text, Links, Images & File Paths
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours | Theme: Clean Light/Indigo Educational

---
## Slide 1: Title Slide
- **Title:** HTML5 Text, Links, Images & File Paths
- **Subtitle:** Month 1 • Week 1 • Day 2 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Structure documents with `<h1>`–`<h6>` without skipping levels
- Emphasize meaning with `<strong>` and `<em>`
- Connect multiple pages using `<a>` and relative paths (`./`, `../`)
- Open external links safely (`target="_blank" rel="noopener noreferrer"`)
- Embed images with `<img>` and accessible `alt` text
- Debug `404` broken paths in Chrome DevTools

---
## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Day 1 Revision & Live Server Check |
| 2 | `15–55m` | Headings, Links, Images & Relative Paths |
| 3 | `55–105m` | 3 Live Demos + Deliberate `404` Path Debug |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Homework |

---
## Slide 4: Day 1 Revision
- `<head>` = invisible metadata (`<title>`); `<body>` = visible content
- Always run via **Live Server** (`http://127.0.0.1:5500`)
- `200 OK` = found | `404 Not Found` = missing path

---
## Slide 5: Introduction — Connecting Pages & Media
- Yesterday we built 1 isolated page
- Today we connect multiple pages (`Home` ↔ `About` ↔ `Projects`) and embed real images!

---
## Slide 6: Why This Topic Matters
- Every real website is a **web** of connected pages and media assets
- 80% of beginner `404` bugs come from broken relative file paths

---
## Slide 7: Real-World Analogy — GPS vs. Walking Directions
- **Absolute URL (`https://...`):** Full GPS street address (*"12 MG Road, Bengaluru"*)
- **Relative Path (`../assets/avatar.svg`):** Directions from *where you are standing right now*

---
## Slide 8: Core Concepts — Heading Hierarchy & Semantic Text
- **One `<h1>` per page** (Main Title)
- Follow order: `h1` → `h2` → `h3` (never pick `h4` just for smaller text!)
- `<strong>` = important | `<em>` = emphasis | `<br />` & `<hr />` = void elements

---
## Slide 9: Technical Explanation — Hyperlinks (`<a>`) & Security
```html
<a href="pages/about.html">About Me</a>
<a href="https://react.dev" target="_blank" rel="noopener noreferrer">
  React Docs
</a>
<a href="mailto:student@example.com">Email Me</a>
```
- `rel="noopener noreferrer"` prevents external tabs from hijacking `window.opener`.

---
## Slide 10: Syntax — Images (`<img>`) & `alt` Accessibility
```html
<img
  src="./assets/avatar.svg"
  alt="Aarav Patel developer avatar"
  width="150"
  height="150"
/>
```
- `alt` helps screen readers, SEO bots, and displays if the image returns `404`.

---
## Slide 11: Relative File Paths Cheat Sheet
| From → To | Relative Path |
|---|---|
| `index.html` → `about.html` (same folder) | `about.html` |
| `index.html` → `pages/about.html` | `pages/about.html` |
| `pages/about.html` → `index.html` | `../index.html` |
| `pages/about.html` → `assets/avatar.svg` | `../assets/avatar.svg` |

---
## Slide 12: Live Demo 1 — Text Formatting
- `CODE/demo-1-text-formatting/index.html`
- Using `<h1>`, `<h2>`, `<h3>`, `<strong>`, `<em>`, `<br />`, `<hr />`

---
## Slide 13: Live Demo 2 — Multi-Page Links & `404` Debugging
- `CODE/demo-2-multipage-links/`
- Linking `index.html` ↔ `pages/about.html`
- Deliberate typo (`abut.html`) → Inspect `404` in DevTools Network tab → Fix!

---
## Slide 14: Live Demo 3 — Developer Profile with Avatar
- `CODE/demo-3-profile-with-media/`
- Upgrading Day 1 Bio Card with `assets/avatar.svg`, `mailto:`, GitHub link, and `pages/projects.html`

---
## Slide 15: Common Mistakes
| ❌ Avoid | ✅ Do Instead |
|---|---|
| Windows backslashes (`assets\pic.png`) | Forward slashes (`assets/pic.png`) |
| Local drive paths (`C:\Users\...`) | Relative paths inside project folder |
| Missing `../` from subfolders | Step up with `../` |
| `target="_blank"` without `rel` | Always add `rel="noopener noreferrer"` |

---
## Slide 16: Best Practices
- Store all images in `assets/` or `images/`
- Keep filenames lowercase with hyphens
- Write descriptive `alt` text (skip `"image of..."`)
- Check DevTools Network tab for zero `404`s

---
## Slide 17: Hands-On Practice (30 Min)
- Open `EXERCISES.md` in `day-002/`
- **Problem 1 (Easy):** `book.html` with semantic headings, `<strong>`, `<em>`, `<hr />`, `<br />`
- **Problem 2 (Medium):** 2-page site (`index.html` ↔ `pages/details.html`) + safe external link

---
## Slide 18: Challenge Problem (15 Min)
- **Problem 3:** Multi-folder `travel-guide/` (`index.html`, `assets/landmark.svg`, `cities/bengaluru.html`)
- Verify `../assets/landmark.svg` and `../index.html` return `200 OK`

---
## Slide 19: Daily Quiz & Summary
- Complete 5 questions in `QUIZ.md`
- **Top Takeaways:** 1 `<h1>` per page, `rel="noopener noreferrer"`, mandatory `alt`, forward slashes `/`, `../` steps up one folder

---
## Slide 20: Homework & Next Lesson Preview
- **Homework (`HOMEWORK.md`):** 2-Page Developer Portfolio Starter (`index.html` + `pages/contact.html` + `assets/avatar.svg`)
- **Tomorrow (Day 3):** *Lists (`<ul>`, `<ol>`), Tables (`<table>`) & Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<footer>`)*
