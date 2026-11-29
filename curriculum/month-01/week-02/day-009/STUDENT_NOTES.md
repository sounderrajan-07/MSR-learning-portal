# STUDENT NOTES — Day 9: Modern Layouts with CSS Flexbox

- **Month / Week / Day:** Month 1 | Week 2 | Day 9
- **Topic:** `display: flex`, `justify-content`, `align-items`, `flex-wrap`, `gap`, `flex: 1`
- **Difficulty:** Beginner
- **Prerequisites:** Days 7–8

---

## 1. Core Flexbox Cheat Sheet
```css
/* 1. Center anything */
.center {
  display: flex;
  justify-content: center; /* Main Axis */
  align-items: center;     /* Cross Axis */
}

/* 2. Navbar (Logo left, links right) */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

/* 3. Responsive wrapping card row */
.card-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}
.card-row > .card {
  flex: 1 1 260px;
}
```

## 2. Common Mistakes
1. Putting `justify-content` on the child instead of the parent.
2. Forgetting `flex-wrap: wrap` on card rows.
3. Forgetting that `flex-direction: column` swaps the Main and Cross axes!

## 3. Official Resources
- [MDN: Flexbox](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox)
