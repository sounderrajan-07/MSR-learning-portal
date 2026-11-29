# WEEKLY ANSWER KEY — Month 1, Week 2 (Days 7–12)

1. **D (`#hero`)** — ID selector has specificity `100` vs Class (`10`) and Element (`1`).
2. **B** — `padding` and `border` stay inside the declared `width`.
3. **B (`align-items`)**
4. **B (`repeat(auto-fit, minmax(260px, 1fr))`)**
5. **A (`p-6`)** — `6 × 0.25rem = 1.5rem (24px)`.
6. **`240px`** (`200 + 15 + 15 + 5 + 5 = 240px`).
7. **Vertically** (when `flex-direction: column`, Main Axis is vertical).
8. `375px` → **1 column** (actually wait: needs `grid` class too; assuming `grid`, `1` on mobile, `3` on desktop `>= 768px`).
9. Add `position: relative;` to `.card`.
10. Missing `grid` (`class="grid grid-cols-3 gap-6"`).
11. `rem` scales relative to the root `<html>` font size, respecting user browser zoom and accessibility preferences.
12. Mobile-First starts with 1-column mobile styles and adds `@media (min-width: ...)` enhancements upward.
13. `pages/contact.html` is inside `pages/`, so it must link `href="../css/styles.css"`.
14. `display: flex; justify-content: space-between; align-items: center;`
15. ```css
    .dashboard { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
    @media (min-width: 768px) { .dashboard { grid-template-columns: 240px 1fr; } }
    ```
