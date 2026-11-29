# STUDENT NOTES — Day 8: The CSS Box Model, Display & Positioning

- **Month / Week / Day:** Month 1 | Week 2 | Day 8
- **Topic:** Box Model (`padding`, `border`, `margin`), `box-sizing: border-box`, `display`, `position` & `z-index`
- **Difficulty:** Beginner
- **Prerequisites:** Day 7 (External CSS, Selectors, Colors, Typography)

---

## 1. What You Will Learn Today
- Control spacing cleanly using **Content, Padding, Border, and Margin**.
- Prevent broken widths with `box-sizing: border-box`.
- Center layouts with `max-width` and `margin: 0 auto`.
- Use `display` (`block`, `inline`, `inline-block`, `none`) and `position` (`relative`, `absolute`, `fixed`, `sticky`) + `z-index`.

---

## 2. Essential CSS Box Model & Positioning Snippets
```css
*, *::before, *::after {
  box-sizing: border-box;
}

.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 1.5rem;
}

.card {
  position: relative;
  padding: 1.25rem;
  border: 1px solid #e2e8f0;
  margin-bottom: 1.5rem;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

---

## 3. Watch Out! Common Mistakes
1. Forgetting `box-sizing: border-box`.
2. Using `position: absolute` without `position: relative` on the parent.
3. Setting `width` on `display: inline` elements (`<a>`, `<span>`).
4. Confusing inner `padding` with outer `margin`.
5. Using `z-index` without setting `position`.

---

## 4. Official Resources
- [MDN: The Box Model](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model)
- [MDN: Positioning](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Positioning)
