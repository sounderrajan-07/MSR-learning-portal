# DAILY QUIZ — Day 10: CSS Grid & Responsive Media Queries

## Part A: Questions
1. **[MCQ]** What does `1fr` mean in `grid-template-columns: 1fr 2fr;`?
   - A) `1px` fixed width  B) `1` fraction of the remaining available space  C) `1rem`  D) `100%` width
2. **[True / False]** In Mobile-First CSS, you write your desktop multi-column rules first and override them with `@media (max-width: 600px)`.
3. **[MCQ]** Which `grid-template-columns` value creates an auto-responsive card grid without media queries?
   - A) `repeat(3, 300px)`  B) `repeat(auto-fit, minmax(260px, 1fr))`  C) `100% 100%`  D) `auto auto`
4. **[Identify the Error]** A student writes `@media (min-width: 768px)` rules, and they work on desktop, but on a real mobile phone the page looks zoomed out like a tiny desktop page. Which `<head>` tag is missing?
5. **[Short Answer]** When should you choose **CSS Grid** over **Flexbox**?

## Part B: Answer Key
1. **B (`1` fraction of available space)** — `1fr 2fr` creates a 1/3 and 2/3 split.
2. **False** — Mobile-First writes 1-column mobile styles as the base, then layers `@media (min-width: ...)` for larger screens.
3. **B (`repeat(auto-fit, minmax(260px, 1fr))`)**
4. `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`
5. Choose **CSS Grid** for 2-dimensional layouts (rows AND columns like dashboards/galleries); choose **Flexbox** for 1D alignment (navbars/button rows).
