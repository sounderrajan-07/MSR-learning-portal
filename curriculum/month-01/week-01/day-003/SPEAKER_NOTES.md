# SPEAKER NOTES — Day 3: Lists, Tables & Semantic HTML5 Structure

### Slide 1–3: Title, Objectives & Agenda
- **What to say:** "Yesterday we linked pages together. Today we organize menus, tables, and entire page layouts using meaningful HTML5 landmarks."

### Slide 4–6: Revision, Intro & Why It Matters
- **Question to ask:** "If a blind user opens a website made only of `<div>` tags, how does their screen reader know where the navigation menu ends and the main article begins?"

### Slide 7: Real-World Analogy
- **How to explain:** Draw two house blueprints on the board: `Room 1 / Room 2` (`<div>`) vs `Lobby / Kitchen / Bedroom` (`<header>` / `<main>` / `<footer>`).

### Slide 8–11: Lists, `<nav>`, Tables & Landmarks
- **What to emphasize:** Only `<li>` may be a direct child of `<ul>` or `<ol>`. Tables are strictly for 2D data (never layouts), and there is only ONE `<main>` per page.

### Slide 12–14: Live Demos 1, 2 & 3
- **What to demonstrate:** Build `demo-1-lists`, `demo-2-tables`, and `demo-3-semantic-portfolio`. Show how DevTools Elements tab cleanly collapses `<header>`, `<main>`, and `<footer>`.

### Slide 15–18: Mistakes, Best Practices, Practice & Challenge
- **Roaming Check:** Watch for `<div>` soup and `<h3>` placed directly inside `<ul>`.

### Slide 19–20: Quiz, Summary & Homework
- **Transition:** "Tonight's homework upgrades your Portfolio to Semantic v2—tomorrow we add interactive `<form>` controls!"
