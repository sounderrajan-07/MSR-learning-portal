# WEEKLY QUIZ — Month 1, Week 2 (Sunday Assessment)
## CSS3, Box Model, Flexbox, CSS Grid, Media Queries & Tailwind CSS (Days 7–12)

- **Duration:** 45 Minutes | **Total Questions:** 15 | **Total Marks:** 30

### Section A: MCQs (5 × 1 = 5 Marks)
1. Which CSS selector has the highest specificity among `.card`, `#hero`, `p`, and `div p`?
   - A) `p`  B) `div p`  C) `.card`  D) `#hero`
2. What does `box-sizing: border-box;` ensure?
   - A) Margins are included in `width`  B) `padding` and `border` are included inside `width`  C) Borders are hidden  D) Text wraps automatically
3. Which Flexbox property aligns items along the **Cross Axis**?
   - A) `justify-content`  B) `align-items`  C) `flex-wrap`  D) `gap`
4. Which CSS Grid declaration creates an auto-responsive card grid without media queries?
   - A) `grid-template-columns: repeat(3, 300px)`  B) `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`  C) `grid-auto-flow: column`  D) `width: 100%`
5. In Tailwind CSS, which utility applies `padding: 1.5rem (24px)`?
   - A) `p-6`  B) `p-24`  C) `m-6`  D) `gap-6`

### Section B: Output / Behaviour Prediction (3 × 2 = 6 Marks)
6. An element has `box-sizing: content-box; width: 200px; padding: 15px; border: 5px solid black;`. What is its total rendered width?
7. A Flex container has `flex-direction: column; justify-content: center;`. Which direction are children centered?
8. In Tailwind, `<div class="grid-cols-1 md:grid-cols-3">` is viewed on a `375px` mobile screen and a `1024px` desktop. How many columns render on each?

### Section C: Debugging (2 × 2 = 4 Marks)
9. A `.badge` with `position: absolute; top: 10px; right: 10px;` jumps to the top-right of the browser window instead of `.card`. Fix it.
10. A Tailwind `<div class="grid-cols-3 gap-6">` still stacks items vertically. What single class is missing?

### Section D: Conceptual (2 × 2.5 = 5 Marks)
11. Explain why developers prefer `rem` over `px` for body/heading typography.
12. Explain the difference between Mobile-First CSS (`min-width`) and Desktop-First CSS (`max-width`).

### Section E: Scenario-Based (2 × 3 = 6 Marks)
13. Your portfolio's `styles.css` loads on `index.html`, but `pages/contact.html` is unstyled (`404`). What is wrong and how do you fix it?
14. You need a navbar with a Logo on the far left and 3 links on the far right, vertically centered. Which 3 Flexbox properties solve this?

### Section F: Short Coding Question (1 × 4 = 4 Marks)
15. Write a Mobile-First CSS Grid rule for `.dashboard` that is 1 column (`1fr`) on mobile and `240px 1fr` at `768px` and above.
