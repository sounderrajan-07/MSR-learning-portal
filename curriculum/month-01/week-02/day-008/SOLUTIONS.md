# SOLUTIONS — Day 8: The CSS Box Model, Display & Positioning

## Solution 1 — Easy (`exercise-1/styles.css`)
```css
*, *::before, *::after {
  box-sizing: border-box;
}

.profile-card {
  max-width: 420px;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background-color: #ffffff;
}
```

## Solution 2 — Medium (`exercise-2/styles.css`)
```css
*, *::before, *::after { box-sizing: border-box; }

.sticky-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background-color: #1e3a8a;
  color: #ffffff;
  padding: 1rem 1.5rem;
}

.nav-list li {
  display: inline-block;
  margin-right: 0.75rem;
}

.nav-link {
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: #2563eb;
  color: #ffffff;
  border-radius: 8px;
  text-decoration: none;
}
```

## Solution 3 — Challenge (`exercise-3/styles.css`)
```css
.product-card {
  position: relative;
  max-width: 320px;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}

.discount-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: #dc2626;
  color: #ffffff;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
}

.help-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 50;
  background-color: #1d4ed8;
  color: #ffffff;
  padding: 0.75rem 1.25rem;
  border-radius: 999px;
}
```
