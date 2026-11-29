# SLIDES — Day 7: CSS3 Selectors, Colors, Typography & Specificity
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours | Theme: Clean Light/Indigo Educational

---
## Slide 1: Title Slide
- **Title:** CSS3 Selectors, Colors, Typography & Specificity
- **Subtitle:** Month 1 • Week 2 • Day 7 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Link external CSS (`<link rel="stylesheet" href="css/styles.css" />`)
- Target elements with Element, `.class`, `#id`, and `:hover`/`:focus` selectors
- Apply Hex, `rgba()`, and HSL colors with high contrast
- Style readable typography with `font-family`, `rem`, and `line-height`
- Predict rule winners using **Specificity & Cascade**

---
## Slide 3: Today's Agenda (165 Min)
| Block | Time | Focus |
|---|---|---|
| 1 | `00–15m` | Week 1 Recap & CSS Path Check |
| 2 | `15–55m` | Selectors, Colors, Typography & Specificity |
| 3 | `55–105m` | 3 Live Demos + DevTools Styles Pane |
| 4 | `105–150m` | Hands-On Practice (`EXERCISES.md`) |
| 5 | `150–165m` | Recap, 5-Q Quiz & Homework |

---
## Slide 4: Week 1 Revision
- Semantic HTML5 gives meaning (`<header>`, `<main>`, `<footer>`)
- Relative paths: `css/styles.css` (root) vs `../css/styles.css` (inside `pages/`)

---
## Slide 5: Introduction — From Plain HTML to Styled Web
- HTML = content & meaning
- **CSS (Cascading Style Sheets)** = colors, fonts, spacing & visual polish

---
## Slide 6: Why This Topic Matters
- One external `.css` file can style 50+ pages consistently
- Understanding Specificity prevents hours of *"why isn't my CSS working?"* frustration

---
## Slide 7: Real-World Analogy — House Skeleton vs. Interior Design
- **HTML** = Bricks, beams, and labeled rooms
- **CSS** = Paint colors, typography signage, lighting, and furniture

---
## Slide 8: 3 Ways to Add CSS (External Wins!)
- Inline (`style="..."`) → Hard to maintain (avoid)
- Internal (`<style>`) → Single page only
- **External (`<link rel="stylesheet" href="css/styles.css" />`)** → **Industry Standard!**

---
## Slide 9: CSS Rule Anatomy & Basic Selectors
```css
/* Selector { property: value; } */
p { color: #334155; }           /* Element */
.card { background: #ffffff; }  /* Class (Reusable!) */
#hero { background: #1e3a8a; }  /* ID (Unique) */
```

---
## Slide 10: Interactive Pseudo-Classes (`:hover` & `:focus`)
```css
.btn { background-color: #1d4ed8; color: #ffffff; }
.btn:hover { background-color: #1e40af; }
input:focus { outline: 2px solid #2563eb; }
```
- Style user interactions cleanly without JavaScript!

---
## Slide 11: Specificity & The Cascade
- **Hierarchy:** `Inline (1000) > ID (100) > Class / :hover (10) > Element (1)`
- **Cascade Rule:** If two selectors have the exact same specificity, the **last rule** wins!
- Inspect crossed-out overridden rules in Chrome DevTools (`F12` → **Styles**).

---
## Slide 12: Colors & Readable Typography
- **Colors:** Hex (`#1d4ed8`), `rgba(30, 58, 138, 0.1)`, HSL (`hsl(224, 76%, 48%)`)
- **Typography:** `'Inter', system-ui, sans-serif`, `font-size: 1rem` (scales with user zoom), `line-height: 1.6`

---
## Slide 13: Live Demo 1 — Selectors & Specificity Conflict
- `CODE/demo-1-selectors-colors/`
- Watch `#special` override `.highlight` override `p` in DevTools Styles pane!

---
## Slide 14: Live Demo 2 — Typography & `:hover`/`:focus` States
- `CODE/demo-2-typography-states/`
- Accessible font hierarchy (`2rem` `h1`, `1rem` body) and focus rings

---
## Slide 15: Live Demo 3 — Styling Our Week 1 Portfolio
- `CODE/demo-3-styled-portfolio-v1/`
- Turning our Week 1 Semantic Portfolio into a modern blue/slate developer site!

---
## Slide 16: Common Mistakes
| ❌ Avoid | ✅ Do Instead |
|---|---|
| Missing `;` after property | Always end declarations with `;` |
| `card {}` (missing dot) | `.card {}` for classes |
| Using `#id` everywhere | Use `.class` selectors 95% of the time |
| Low-contrast gray on white | Test contrast (`#0f172a` on `#f8fafc`) |

---
## Slide 17: Best Practices
- Keep CSS in `css/styles.css`
- Use `rem` for font sizes and unitless `line-height: 1.6`
- Always preserve visible `:focus` outlines for keyboard users

---
## Slide 18: Hands-On Practice & Challenge (45 Min)
- **Easy:** `card.html` + `styles.css` (class selectors & Hex colors)
- **Medium:** `buttons.html` (`:hover`, `:focus`, specificity override)
- **Challenge:** `article-theme.html` (typography scale in `rem` + `rgba()` callout box)

---
## Slide 19: Daily Quiz & Summary
- Complete 5 questions in `QUIZ.md`
- **Top Takeaways:** External `<link>`, `.class` over `#id`, Specificity (`1000 > 100 > 10 > 1`), `rem` typography

---
## Slide 20: Homework & Next Lesson Preview
- **Homework (`HOMEWORK.md`):** Style your 3-page Week 1 Portfolio with a shared `css/styles.css`
- **Tomorrow (Day 8):** *The CSS Box Model (`margin`, `border`, `padding`), `box-sizing: border-box`, `display` & `position`!*
