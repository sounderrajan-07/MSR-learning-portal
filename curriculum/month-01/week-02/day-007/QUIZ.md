# DAILY QUIZ — Day 7: CSS3 Selectors, Colors, Typography & Specificity

## Part A: Questions
1. **[MCQ]** Which method of adding CSS is the industry standard for multi-page websites?
   - A) Inline `style=""`  B) Internal `<style>`  C) External `<link rel="stylesheet" href="css/styles.css" />`  D) HTML `<font>` tag
2. **[Specificity]** An element `<p id="intro" class="lead">` has 3 rules: `p { color: black; }`, `.lead { color: blue; }`, `#intro { color: green; }`. Which color wins?
   - A) Black  B) Blue  C) Green  D) Red
3. **[True / False]** Using `rem` for `font-size` respects the user's browser zoom and accessibility font-size settings better than `px`.
4. **[Identify the Error]** Why does `card { background-color: white; }` fail to style `<div class="card">`?
5. **[Short Answer]** What is the CSS Cascade rule when two selectors have the exact same specificity?

## Part B: Answer Key
1. **C** — External stylesheets keep styling reusable and maintainable across all pages.
2. **C (Green)** — `#intro` (ID, specificity `100`) beats `.lead` (Class, `10`) and `p` (Element, `1`).
3. **True**
4. Missing the leading dot `.` — it should be `.card { background-color: white; }`.
5. The **last rule** declared in the CSS file wins.
