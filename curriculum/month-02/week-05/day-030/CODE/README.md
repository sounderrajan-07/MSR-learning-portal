# Day 30 Code Demos — Mini Project Lab: API-Based Weather / Movie App

### Program 1: Safe Search URL Builder
```javascript
function buildSearchUrl(base, query) {
  const clean = query.trim();
  if (!clean) throw new Error('Enter a search term');
  return `${base}?q=${encodeURIComponent(clean)}`;
}
console.log(buildSearchUrl('https://api.example.com/movies', 'Spider Man'));
```
- **Expected Output:** `https://api.example.com/movies?q=Spider%20Man`
- **Explanation:** Safely trims and URL-encodes user search queries.

### Program 2: Rendering Card Markup from API Data
```javascript
const movies = [{ title: 'Vikram', year: 2022 }, { title: 'Leo', year: 2023 }];
const labels = movies.map(m => `${m.title} (${m.year})`);
console.log(labels.join(' | '));
```
- **Expected Output:** `Vikram (2022) | Leo (2023)`
- **Explanation:** Maps API response objects into display strings.
