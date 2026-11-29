# WEEKLY ASSIGNMENT — Month 1, Week 1
## Accessible Multi-Page Community Tech Conference Website

- **Recommended Deadline:** Sunday Evening (Before Week 2 Day 7 Begins)
- **Estimated Effort:** 2.5 – 3 Hours

---

## 1. Scenario
You are volunteering as the web developer for **DevConnect 2026**, a local student & junior developer conference. Before a designer applies CSS3 and Tailwind styling next week, you must deliver a clean, accessible, multi-page semantic HTML5 website tracked in Git and published on GitHub.

---

## 2. Project Requirements
Create a 3-page website inside `devconnect-2026/`:
1. **`index.html` (Home Page):**
   - `<header>` with conference title (`<h1>`) and `<nav aria-label="Main Navigation">` linking to all 3 pages.
   - `<main>` with a `<figure>` + `<figcaption>` banner, an *About the Event* `<section>`, and a 3-slot *Event Schedule* `<table>` (`<thead>`, `<tbody>`, `<th scope="col">`).
   - `<footer>` with organizer email (`mailto:`) and copyright.
2. **`pages/speakers.html` (Speakers Page):**
   - Navigation back to `../index.html` and `register.html`.
   - At least **3 `<article>` speaker cards**, each with speaker photo (`<img>` with `alt`), role (`<strong>`/`<em>`), and a `<ul>` of talk topics.
3. **`pages/register.html` (Registration Page):**
   - Accessible `<form action="/register" method="post">` using `<fieldset>` and `<legend>`.
   - Required fields: `fullName` (`text`, `minlength="2"`), `email` (`email`), `ticketTier` (3 `radio` buttons sharing one `name`), `workshop` (`<select>`), `terms` (`checkbox`), and `notes` (`<textarea>`).

---

## 3. Technical Requirements
- Valid HTML5 boilerplate on all 3 pages (`<!DOCTYPE html>`, `lang="en"`, UTF-8, viewport).
- Unique `<title>`, `<meta name="description">`, and Open Graph (`og:title`, `og:description`) tags on every page.
- Explicit `<label for="...">` paired with `id="..."` and `name="..."` on every form control.
- External links use `target="_blank" rel="noopener noreferrer"`.
- Zero `404` errors in Chrome DevTools **Network** tab; Lighthouse Accessibility & SEO >= 90.
- Git repository with `.gitignore`, `README.md`, and **at least 4 clean commits** pushed to GitHub.

---

## 4. Deliverables
- Public GitHub repository URL (`devconnect-2026`).
- Screenshot or `LIGHTHOUSE_NOTES.txt` showing Accessibility & SEO scores.

---

## 5. Grading Criteria (100 Marks)
| Criteria | Marks |
|---|---|
| Multi-Page Semantic HTML5 Structure (`<header>`, `<nav>`, `<main>`, `<article>`, `<table>`) | 25 |
| Relative File Paths (`../`, `assets/`) & Zero `404`s | 20 |
| Accessible Form Design (`<label>`, `name`, `method="post"`, Native Validation) | 25 |
| SEO Meta Tags, Open Graph & Lighthouse Accessibility >= 90 | 15 |
| Git Workflow (`.gitignore`, `README.md`, 4+ Clean Commits on GitHub) | 15 |

---

## 6. Bonus Features (Optional +10 Extra Credit)
- Add a 4th page `pages/venue.html` with an accessible `<iframe title="Venue Map" loading="lazy">` and an `<audio controls>` welcome message snippet.
