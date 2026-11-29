# DAILY QUIZ — Day 8: The CSS Box Model, Display & Positioning

## Part A: Questions
1. **[MCQ]** What are the 4 layers of the CSS Box Model from **inside to outside**?
   - A) Margin → Border → Padding → Content  B) Content → Padding → Border → Margin  C) Border → Content → Margin → Padding  D) Padding → Content → Margin → Border
2. **[Output Prediction]** An element has `box-sizing: content-box; width: 300px; padding: 20px; border: 5px solid black;`. What is its total rendered width?
   - A) `300px`  B) `325px`  C) `350px`  D) `340px`
3. **[True / False]** Setting `width: 200px` on a `display: inline` `<span>` will force the span to become 200px wide.
4. **[Identify the Error]** A `.badge` has `position: absolute; top: 10px; right: 10px;`, but instead of sitting in the top-right corner of `.card`, it jumps to the top-right corner of the whole browser screen. Why?
5. **[Short Answer]** What is the difference between `position: sticky` and `position: fixed`?

## Part B: Answer Key
1. **B (Content → Padding → Border → Margin)**
2. **C (`350px`)** — `300 + 20(L) + 20(R) + 5(L) + 5(R) = 350px`. (With `box-sizing: border-box`, it stays `300px`!)
3. **False** — `inline` elements ignore `width` and `height`; use `display: inline-block` or `block`.
4. `.card` is missing `position: relative;`! Without a positioned ancestor, `absolute` falls back to the viewport.
5. `fixed` is always pinned to the viewport regardless of scroll; `sticky` scrolls normally until it reaches its threshold (e.g., `top: 0`), then sticks.
