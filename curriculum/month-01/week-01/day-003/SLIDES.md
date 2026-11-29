# SLIDES — Day 3: Lists, Tables & Semantic HTML5 Structure
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours | Theme: Clean Light/Indigo Educational

---
## Slide 1: Title Slide
- **Title:** Lists, Tables & Semantic HTML5 Structure
- **Subtitle:** Month 1 • Week 1 • Day 3 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Create unordered (`<ul>`) and ordered (`<ol>`) lists with `<li>`
- Build accessible navigation bars (`<nav><ul><li><a>`)
- Construct 2D data tables (`<thead>`, `<tbody>`, `<tr>`, `<th scope="col">`, `<td>`)
- Replace `<div>` soup with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`

---
## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Day 2 Revision & Relative Paths |
| 2 | `15–55m` | Lists, Tables & Semantic Landmarks |
| 3 | `55–105m` | 3 Live Demos (`lists`, `tables`, `semantic-portfolio`) |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Homework |

---
## Slide 4: Day 2 Revision
- One `<h1>` per page; `<strong>` & `<em>` for meaning
- `target="_blank" rel="noopener noreferrer"` for safe external links
- `../` steps up one directory level

---
## Slide 5: Introduction — Organizing Content & Layouts
- How do Amazon and Netflix group menus, product cards, and pricing tables?
- Today we give every part of our webpage a **clear, meaningful structure**.

---
## Slide 6: Why This Topic Matters
- Screen readers jump directly to `<nav>` and `<main>` landmarks
- Search engines (Google SEO) rank structured semantic HTML higher
- Clean HTML landmarks make Week 2 CSS Flexbox & Grid effortless

---
## Slide 7: Real-World Analogy — The House Blueprint
- `<div>`, `<div>`, `<div>` = *"Room 1, Room 2, Room 3"* (nobody knows what goes where!)
- `<header>`, `<main>`, `<footer>` = *"Lobby, Living Room, Basement"* (clear purpose!)

---
## Slide 8: Core Concepts — Lists (`<ul>` vs `<ol>`)
- **`<ul>` (Unordered):** Bullet points where order doesn't matter (skills, nav links)
- **`<ol>` (Ordered):** Numbered steps where sequence matters (recipes, setup steps)
- **Strict Rule:** Direct children of `<ul>`/`<ol>` MUST be `<li>`!

---
## Slide 9: Technical Explanation — Semantic Navigation (`<nav>`)
```html
<header>
  <h1>Aarav Patel</h1>
  <nav aria-label="Main Navigation">
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="pages/projects.html">Projects</a></li>
    </ul>
  </nav>
</header>
```

---
## Slide 10: Syntax — Accessible HTML5 Tables (`<table>`)
```html
<table>
  <thead>
    <tr><th scope="col">Month</th><th scope="col">Focus</th></tr>
  </thead>
  <tbody>
    <tr><td>Month 1</td><td>HTML5, CSS3 &amp; JS</td></tr>
  </tbody>
</table>
```
- **Rule:** Tables are for **2D data only** — never for page layouts!

---
## Slide 11: Semantic HTML5 Landmarks Map
| Landmark | Purpose | Rule |
|---|---|---|
| `<header>` | Top branding / intro | Can hold `<nav>` |
| `<nav>` | Major navigation links | Add `aria-label` |
| `<main>` | Primary unique content | **Only 1 per page!** |
| `<article>` | Self-contained card/post | Reusable unit |
| `<footer>` | Copyright & bottom links | Page bottom |

---
## Slide 12: Live Demo 1 — Lists (`demo-1-lists`)
- Skills `<ul>` + Daily Workflow `<ol>`
- Inspecting list semantics in Chrome DevTools Elements tab

---
## Slide 13: Live Demo 2 — Course Schedule Table (`demo-2-tables`)
- `<thead>`, `<tbody>`, `<tfoot>`, and `<th scope="col">`
- Displaying the 6-Month MERN Roadmap cleanly

---
## Slide 14: Live Demo 3 — Semantic Portfolio (`demo-3-semantic-portfolio`)
- Upgrading Day 2 Bio Card with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`

---
## Slide 15: Common Mistakes
| ❌ Avoid | ✅ Do Instead |
|---|---|
| `<ul><h3>Title</h3><li>...</li></ul>` | Put `<h3>` outside `<ul>` |
| Using `<table>` for page columns | Use semantic tags + Week 2 CSS Grid/Flexbox |
| Two `<main>` elements on one page | Exactly ONE `<main>` per page |
| Using `<td>` for column headers | Use `<th scope="col">` inside `<thead>` |

---
## Slide 16: Best Practices
- Replace generic `<div>` soup with semantic landmarks
- Always add `scope="col"` to table column headers
- Use `aria-label` on `<nav>` when a page has multiple nav regions

---
## Slide 17: Hands-On Practice (30 Min)
- Open `EXERCISES.md` in `day-003/`
- **Problem 1 (Easy):** `recipe.html` with `<ul>` ingredients & `<ol>` steps
- **Problem 2 (Medium):** `grades.html` semantic `<table>` with `<thead>`, `<tbody>`, `<tfoot>`

---
## Slide 18: Challenge Problem (15 Min)
- **Problem 3:** `blog.html` using `<header>`, `<nav><ul>`, `<main>` with 2 `<article>` cards, `<aside>`, and `<footer>`

---
## Slide 19: Daily Quiz & Summary
- Complete 5 questions in `QUIZ.md`
- **Top Takeaways:** `<li>` inside `<ul>`/`<ol>`, `<table>` for data only, 1 `<main>` per page, `<article>` for self-contained cards

---
## Slide 20: Homework & Next Lesson Preview
- **Homework (`HOMEWORK.md`):** Semantic Portfolio v2 (Navigation, Skills `<ul>`, Roadmap `<table>`, 2 `<article>` cards)
- **Tomorrow (Day 4):** *HTML5 Forms, Inputs, `<label>` & Native Validation!*
