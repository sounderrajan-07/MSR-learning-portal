# STUDENT NOTES — Day 10: CSS Grid & Responsive Media Queries

- **Month / Week / Day:** Month 1 | Week 2 | Day 10
- **Topic:** `display: grid`, `fr`, `repeat(auto-fit, minmax())`, Mobile-First `@media` Queries
- **Difficulty:** Beginner
- **Prerequisites:** Day 9 (Flexbox)

---

## 1. CSS Grid & Mobile-First Cheat Sheet
```css
/* Auto-responsive card grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

/* Mobile-first layout (1 col -> 2 cols at 768px+) */
.dashboard {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
@media (min-width: 768px) {
  .dashboard {
    grid-template-columns: 240px 1fr;
  }
}
```

## 2. Official Resources
- [MDN: CSS Grid Layout](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids)
