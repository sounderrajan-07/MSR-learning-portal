# HANDS-ON EXERCISES — Day 10: CSS Grid & Responsive Media Queries

## Problem 1 — Easy: 2×2 KPI Stats Grid
- Create `exercise-1/index.html` + `styles.css`.
- Arrange 4 `.stat-card` items in a `2`-column Grid (`grid-template-columns: repeat(2, 1fr); gap: 1rem;`).

## Problem 2 — Medium: Auto-Responsive Project Gallery
- Create `exercise-2/index.html` + `styles.css`.
- Build a 6-card gallery using `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem;`.

## Problem 3 — Challenge: Mobile-First Responsive Dashboard Shell
- Create `exercise-3/index.html` + `styles.css`.
- Mobile default (`< 768px`): 1 column (`grid-template-columns: 1fr;`).
- `@media (min-width: 768px)`: 2 columns (`240px 1fr` — Sidebar + Main Content).
- Verify at `375px` and `1024px` in Chrome DevTools Device Toolbar (`Ctrl+Shift+M`).
