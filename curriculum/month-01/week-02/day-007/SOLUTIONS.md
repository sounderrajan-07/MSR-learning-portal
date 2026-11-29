# SOLUTIONS — Day 7: CSS3 Selectors, Colors, Typography & Specificity

## Solution 1 — Easy (`exercise-1/styles.css`)
```css
body {
  background-color: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, sans-serif;
}

.card {
  background-color: #ffffff;
}

.badge {
  background-color: #1d4ed8;
  color: #ffffff;
}
```

## Solution 2 — Medium (`exercise-2/styles.css`)
```css
.btn {
  background-color: #2563eb;
  color: #ffffff;
  font-size: 1rem;
  border: none;
  cursor: pointer;
}

.btn:hover {
  background-color: #1d4ed8;
}

.btn:focus-visible {
  outline: 3px solid #93c5fd;
}

.btn-danger {
  background-color: #dc2626;
}

.btn-danger:hover {
  background-color: #b91c1c;
}
```
- **Why `.btn-danger` wins:** Both `.btn` and `.btn-danger` have Specificity `10` (single class), so by the **Cascade**, the later rule wins!

## Solution 3 — Challenge (`exercise-3/styles.css`)
```css
body {
  font-family: system-ui, -apple-system, sans-serif;
  color: #1e293b;
  background-color: #ffffff;
}

h1 { font-size: 2.25rem; color: #0f172a; }
h2 { font-size: 1.5rem; color: #1e3a8a; }
p { font-size: 1rem; line-height: 1.7; }

.callout {
  background-color: rgba(37, 99, 235, 0.08);
  color: #1e3a8a;
}
```
