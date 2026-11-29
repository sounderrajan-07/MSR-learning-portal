# WEEKLY CODING TEST — Month 1, Week 1
## Practical HTML5 & Git Assessment

- **Duration:** 60 Minutes | **Total Marks:** 40 | **Allowed Concepts:** Days 1–6 Only (HTML5, Forms, Semantics, SEO/a11y, Git)

---

### Task 1 (Easy — 10 Marks): Semantic Course Schedule Page
- **Problem Statement:** Create `schedule.html` displaying a 3-day study timetable using semantic HTML5.
- **Requirements:**
  1. Valid HTML5 boilerplate with `<title>Week 1 Schedule</title>` and `<meta name="description">`.
  2. `<header>` with one `<h1>` and `<main>` containing a `<table>`.
  3. `<table>` must use `<thead>`, `<tbody>`, `<th scope="col">` (`Day`, `Topic`, `Duration`), and 3 rows.
  4. `<footer>` with copyright text.
- **Constraints:** No `<div>` tags allowed; no inline CSS.
- **Test Cases:**
  - Opens in Live Server with `200 OK` in DevTools Network tab.
  - Lighthouse Accessibility & SEO >= 90.

---

### Task 2 (Medium — 15 Marks): Multi-Page Registration & Relative Paths
- **Problem Statement:** Build a 2-page mini-site (`index.html` at root and `pages/register.html`) sharing an image `assets/badge.svg`.
- **Requirements:**
  1. `index.html` links to `pages/register.html` inside `<nav><ul>`, displays `assets/badge.svg` with `alt`, and has 1 external link to MDN with `target="_blank" rel="noopener noreferrer"`.
  2. `pages/register.html` links back to `../index.html`, displays `../assets/badge.svg`, and contains a `<form method="post">` with:
     - `fullName` (`text`, `required`, `minlength="2"`)
     - `email` (`email`, `required`)
     - `track` (`<select>`, `required`: Frontend / Backend / Full Stack)
     - `mode` (2 `radio` buttons sharing `name="mode"`, `required`)
     - Every control paired with `<label for="...">` and `id="..."`.
- **Constraints:** Zero `404` requests in DevTools Network tab; no `placeholder`-only labels.
- **Test Cases:**
  - Submitting empty form is blocked by browser validation.
  - Clicking either radio button deselects the other.
  - Clicking back-link from `pages/register.html` loads `index.html` (`200 OK`).

---

### Task 3 (Challenge — 15 Marks): Git-Tracked Accessible Startup Landing Page
- **Problem Statement:** Create a folder `tech-launch/`, initialize a Git repository, and build an accessible `index.html` with `.gitignore` and `README.md`.
- **Requirements:**
  1. `index.html` includes SEO `<meta name="description">`, `og:title`, `og:description`, `<header>` with `<nav aria-label="Main">`, `<main>` with 2 `<article>` feature cards, `<figure>` + `<figcaption>`, and `<footer>`.
  2. `.gitignore` ignores `.env`, `.DS_Store`, `Thumbs.db`.
  3. Create a dummy `.env` file, verify `git status` ignores it, and record **2 clean commits** (`git log --oneline`).
- **Mark Allocation:** Semantic HTML5 & SEO/OG (`6m`) | Accessibility & Zero `404`s (`4m`) | `.gitignore` + `README.md` + 2 clean commits (`5m`).
