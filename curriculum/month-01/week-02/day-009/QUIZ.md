# DAILY QUIZ — Day 9: Modern Layouts with CSS Flexbox

## Part A: Questions
1. **[MCQ]** Which property aligns Flex items along the **Main Axis**?
   - A) `align-items`  B) `justify-content`  C) `flex-wrap`  D) `gap`
2. **[True / False]** Putting `display: flex` on a parent also turns grandchildren inside nested `<div>`s into Flex items.
3. **[Output Prediction]** A Flex container has `flex-direction: column; align-items: center;`. Which direction are the items centered?
   - A) Vertically  B) Horizontally  C) Diagonally  D) Not centered
4. **[Identify the Error]** A 3-card row overflows horizontally on mobile phones even though `display: flex; gap: 1rem;` is set. What single CSS property fixes wrapping?
5. **[Short Answer]** Why is `gap: 1rem;` preferred over adding `margin-right: 1rem;` to every Flex item?

## Part B: Answer Key
1. **B (`justify-content`)**
2. **False** — `display: flex` only applies to **direct children**.
3. **B (Horizontally)** — `flex-direction: column` makes the Cross Axis (`align-items`) horizontal!
4. `flex-wrap: wrap;`
5. `gap` adds space *only between* items without leaving an unwanted trailing margin on the last item.
