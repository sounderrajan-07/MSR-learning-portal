# HANDS-ON EXERCISES — Day 9: Modern Layouts with CSS Flexbox

## Problem 1 — Easy: Centered Login Card
- Create `exercise-1/index.html` + `styles.css`.
- Center a `.login-card` (`max-width: 360px`) vertically and horizontally on the full screen (`min-height: 100vh; display: flex; justify-content: center; align-items: center;`).

## Problem 2 — Medium: 3-Section Flexbox Navbar
- Create `exercise-2/index.html` + `styles.css`.
- Build a `<header class="navbar">` with: Brand Logo (left), `<ul>` nav links (center, `display: flex; gap: 1.5rem;`), and `"Sign In"` button (right) using `justify-content: space-between; align-items: center;`.

## Problem 3 — Challenge: Responsive Wrapping Pricing Row
- Create `exercise-3/index.html` + `styles.css`.
- Build 3 pricing cards (`Starter`, `Pro`, `Team`) inside `.pricing-row` (`display: flex; flex-wrap: wrap; gap: 1.5rem;`) where each `.card` has `flex: 1 1 250px;`. Resize DevTools to verify clean wrapping with zero horizontal scrollbars.
