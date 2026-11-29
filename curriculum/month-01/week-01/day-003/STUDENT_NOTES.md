# STUDENT NOTES — Day 3: Lists, Tables & Semantic HTML5 Structure

- **Month / Week / Day:** Month 1 | Week 1 | Day 3
- **Topic:** Lists (`<ul>`, `<ol>`), Tables (`<table>`) & Semantic Landmarks
- **Difficulty:** Beginner
- **Prerequisites:** Days 1–2 (HTML5 Boilerplate, Links, Images, Relative Paths)

---

## 1. What You Will Learn Today
- Create bulleted (`<ul>`) and numbered (`<ol>`) lists.
- Build semantic navigation menus using `<nav>` + `<ul>`.
- Display structured rows and columns with `<table>`, `<thead>`, `<tbody>`, `<th>`, and `<td>`.
- Organize pages cleanly with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.

---

## 2. Core Concepts

### A. Lists (`<ul>`, `<ol>`, `<li>`)
- Use `<ul>` when order doesn't matter (skills, menu links).
- Use `<ol>` when order matters (step-by-step instructions).
- Every item inside `<ul>` or `<ol>` **must** be wrapped in `<li>...</li>`.

### B. Tables (`<table>`)
```html
<table>
  <thead>
    <tr>
      <th scope="col">Course</th>
      <th scope="col">Duration</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>MERN Stack</td>
      <td>24 Weeks</td>
    </tr>
  </tbody>
</table>
```
- **Rule:** Use tables **only** for tabular data (schedules, pricing, leaderboards)—never for page layout!

### C. Semantic HTML5 Landmarks
| Tag | Meaning |
|---|---|
| `<header>` | Top brand / intro area |
| `<nav>` | Major navigation links |
| `<main>` | Primary unique content (only 1 per page!) |
| `<section>` | Thematic group of content with a heading |
| `<article>` | Self-contained item (blog post, project card) |
| `<footer>` | Copyright & bottom links |

---

## 3. Common Mistakes
1. Putting `<p>` directly inside `<ul>` instead of `<li>`.
2. Using `<table>` for page layout.
3. Using two `<main>` elements on one page.
4. Writing `<div>` everywhere instead of `<header>`, `<main>`, `<footer>`.
5. Using `<td>` instead of `<th>` for column headers.

---

## 4. Official Resources
- [MDN: HTML Lists](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul)
- [MDN: HTML Table Basics](https://developer.mozilla.org/en-US/docs/Learn/HTML/Tables/Basics)
- [MDN: Semantics](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)
