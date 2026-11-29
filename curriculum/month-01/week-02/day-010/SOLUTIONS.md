# SOLUTIONS — Day 10: CSS Grid & Responsive Media Queries

## Solution 1 — Easy (`exercise-1/styles.css`)
```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  max-width: 640px;
  margin: 2rem auto;
}
.stat-card { padding: 1.5rem; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; }
```

## Solution 2 — Medium (`exercise-2/styles.css`)
```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
  max-width: 1000px;
  margin: 2rem auto;
  padding: 0 1rem;
}
```

## Solution 3 — Challenge (`exercise-3/styles.css`)
```css
.dashboard {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  padding: 1rem;
}
@media (min-width: 768px) {
  .dashboard {
    grid-template-columns: 240px 1fr;
  }
}
```
