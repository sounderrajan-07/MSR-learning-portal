# HANDS-ON EXERCISES — Day 8: The CSS Box Model, Display & Positioning

## Problem 1 — Easy: Centered Box-Model Profile Card
- Create `exercise-1/index.html` + `styles.css`.
- Add `*, *::before, *::after { box-sizing: border-box; }`.
- Style `.profile-card` with `max-width: 420px; margin: 2rem auto; padding: 1.5rem; border: 1px solid #cbd5e1; border-radius: 12px;`.

## Problem 2 — Medium: Sticky Header & `inline-block` Nav Pills
- Create `exercise-2/index.html` + `styles.css`.
- Make `<header>` sticky (`position: sticky; top: 0; z-index: 20;`) with enough dummy `<p>` content to scroll.
- Style `<nav> li` as `display: inline-block; margin-right: 0.75rem;` and `.nav-link` with `display: inline-block; padding: 0.5rem 1rem;`.

## Problem 3 — Challenge: E-Commerce Product Card with Corner Badge & Fixed Help Button
- Create `exercise-3/index.html` + `styles.css`.
- Build a `.product-card` (`position: relative; max-width: 320px; padding: 1.5rem;`) containing a `.discount-badge` (`position: absolute; top: 12px; right: 12px;`).
- Add a `.help-btn` (`position: fixed; bottom: 20px; right: 20px; z-index: 50;`).
