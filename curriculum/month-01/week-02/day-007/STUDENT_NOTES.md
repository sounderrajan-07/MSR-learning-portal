# STUDENT NOTES — Day 7: CSS3 Selectors, Colors, Typography & Specificity

- **Month / Week / Day:** Month 1 | Week 2 | Day 7
- **Topic:** External CSS, Selectors, Colors, Typography (`rem`) & Specificity
- **Difficulty:** Beginner
- **Prerequisites:** Week 1 (`D001`–`D006`)

---

## 1. What You Will Learn Today
- Link an external stylesheet (`css/styles.css`) to your HTML5 pages.
- Target elements with Element (`p`), Class (`.card`), ID (`#hero`), and Pseudo-class (`:hover`, `:focus`) selectors.
- Style colors (Hex, `rgba()`, HSL) and readable typography (`font-family`, `rem`, `line-height`).
- Understand why some CSS rules override others (**Cascade & Specificity**).

---

## 2. Connecting External CSS
In `<head>`:
```html
<link rel="stylesheet" href="css/styles.css" />
```
*(Inside `pages/projects.html`, use `href="../css/styles.css"`!)*

---

## 3. Selectors & Specificity Cheat Sheet
| Selector | Example | Specificity | When to Use |
|---|---|---|---|
| Element | `p { color: #334155; }` | `1` (Lowest) | Base defaults |
| Class | `.card { background: #fff; }` | `10` | **95% of your styling!** |
| Pseudo-class | `.btn:hover { ... }` | `10` | Interactive states |
| ID | `#hero { ... }` | `100` | Avoid for styling; prefer classes |
| Inline `style=""` | `<p style="color:red">` | `1000` (Highest) | Avoid |

---

## 4. Watch Out! Common Mistakes
1. Missing semicolon `;` after a property value.
2. Forgetting the `.` on class selectors (`.btn` vs `btn`).
3. Broken CSS path (`404` in Network tab) when linking from `pages/`.
4. Low-contrast text colors.
5. Overusing `#id` selectors instead of `.class` selectors.

---

## 5. Official Resources
- [MDN: CSS First Steps](https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps)
- [MDN: CSS Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity)
