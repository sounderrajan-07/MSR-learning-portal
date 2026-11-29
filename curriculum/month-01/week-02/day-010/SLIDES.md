# SLIDES — Day 10: CSS Grid & Responsive Media Queries
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours

---
## Slide 1: Title Slide
- **Title:** CSS Grid & Responsive Media Queries
- **Subtitle:** Month 1 • Week 2 • Day 10 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Contrast Flexbox (1D) vs. CSS Grid (2D)
- Define columns using `fr` units & `repeat()`
- Build fluid grids with `auto-fit` + `minmax()`
- Write Mobile-First `@media (min-width: ...)` queries
- Test responsive layouts in Chrome DevTools Device Toolbar

---
## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Day 9 Flexbox Recap |
| 2 | `15–55m` | CSS Grid, `fr`, `minmax()` & Mobile-First Media Queries |
| 3 | `55–105m` | 3 Live Demos + DevTools Device Toolbar |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Homework |

---
## Slide 4: Day 9 Revision
- Flexbox (`display: flex`, `justify-content`, `align-items`, `gap`, `flex-wrap`)

---
## Slide 5: Introduction — 1D Flexbox vs. 2D CSS Grid
- **Flexbox:** Great for 1D navbars & button rows
- **CSS Grid:** Built for 2D page layouts (sidebar + header + card grids)

---
## Slide 6: Why This Topic Matters
- 60%+ of web traffic is on mobile phones—layouts must adapt seamlessly from 375px to 1440px+

---
## Slide 7: Real-World Analogy — Single Shelf vs. Bookshelf Grid
- Flexbox = 1 row shelf
- CSS Grid = Rows AND Columns lined up like a spreadsheet

---
## Slide 8: The `fr` Unit & `repeat()`
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
```

---
## Slide 9: Auto-Responsive Grid (`auto-fit` + `minmax`)
```css
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}
```
- Automatically adapts 1 → 2 → 3 columns with zero media queries!

---
## Slide 10: Mobile-First `@media` Queries
```css
.dashboard { display: grid; grid-template-columns: 1fr; gap: 1rem; }

@media (min-width: 768px) {
  .dashboard { grid-template-columns: 240px 1fr; }
}
```

---
## Slide 11: Chrome DevTools Device Toolbar (`Ctrl+Shift+M`)
- Test `375px` (Mobile), `768px` (Tablet), and `1280px` (Desktop)
- Toggle the **`grid`** badge in Elements tab

---
## Slide 12–14: Live Demos 1, 2 & 3
- Demo 1: `demo-1-grid-basics/` | Demo 2: `demo-2-auto-fit-cards/` | Demo 3: `demo-3-responsive-dashboard/`

---
## Slide 15–16: Common Mistakes & Best Practices
- Always keep `<meta name="viewport">` | Use `fr` instead of fixed `px` | Design Mobile-First

---
## Slide 17–18: Hands-On Practice & Challenge
- **Easy:** 2×2 KPI Stats Grid | **Medium:** `auto-fit` Portfolio Grid | **Challenge:** Responsive Sidebar + Main Dashboard

---
## Slide 19–20: Quiz, Summary & Day 11 Preview
- **Tomorrow (Day 11):** *Tailwind CSS Utility-First Styling & Responsive Grids!*
