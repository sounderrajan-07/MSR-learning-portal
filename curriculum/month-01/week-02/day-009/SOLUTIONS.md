# SOLUTIONS — Day 9: Modern Layouts with CSS Flexbox

## Solution 1 — Easy (`exercise-1/styles.css`)
```css
*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f8fafc;
}
.login-card { width: 100%; max-width: 360px; padding: 2rem; background: #fff; border-radius: 12px; }
```

## Solution 2 — Medium (`exercise-2/styles.css`)
```css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background-color: #1e3a8a;
  color: #ffffff;
}
.nav-links {
  display: flex;
  list-style: none;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
}
```

## Solution 3 — Challenge (`exercise-3/styles.css`)
```css
.pricing-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  max-width: 960px;
  margin: 2rem auto;
  padding: 0 1rem;
}
.card {
  flex: 1 1 250px;
  padding: 1.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background-color: #ffffff;
}
```
