# HANDS-ON EXERCISES — Day 2: HTML5 Text, Links, Images & File Paths

> **Rule:** Complete all exercises on your own before viewing `SOLUTIONS.md`. Always use **Live Server**.

---

## Problem 1 — Easy: Formatted Book Summary Page
- **Skills Tested:** `<h1>`–`<h3>`, `<p>`, `<strong>`, `<em>`, `<br />`, `<hr />`.
- **Problem Statement:** Create `book.html` summarizing your favorite book or movie.
- **Requirements:**
  1. One `<h1>` with the title.
  2. Two `<h2>` sections (*Overview* and *Key Quote*).
  3. Use `<strong>` for key words, `<em>` for the author/director name, `<hr />` between sections, and `<br />` inside a 2-line quote.

---

## Problem 2 — Medium: Two-Page Navigation with External Safe Link
- **Skills Tested:** Relative paths (`pages/details.html`, `../index.html`), `target="_blank"`, `rel="noopener noreferrer"`.
- **Problem Statement:** Build a 2-page mini-site (`index.html` at root and `details.html` inside `pages/`).
- **Requirements:**
  1. `index.html` links to `pages/details.html` and includes one external link to `https://developer.mozilla.org` opening safely in a new tab.
  2. `pages/details.html` links back to `../index.html`.
  3. Test both links in Live Server and confirm `200 OK` in DevTools Network tab.

---

## Problem 3 — Challenge: Multi-Folder Travel Guide with Images
- **Skills Tested:** `<img>` (`src`, `alt`, `width`, `height`), multi-level relative paths (`../assets/...`), debugging `404`.
- **Problem Statement:** Create a folder `travel-guide/` containing `index.html`, `assets/landmark.svg`, and `cities/bengaluru.html`.
- **Requirements:**
  1. Both `index.html` and `cities/bengaluru.html` must display `assets/landmark.svg` using the correct relative path from their respective folders.
  2. `index.html` links to `cities/bengaluru.html`, and `bengaluru.html` links back to `../index.html`.
  3. Add descriptive `alt` text and `width="180"` `height="120"`.
