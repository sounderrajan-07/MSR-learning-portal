# Trainer Notes — Day 30: Mini Project Lab: API-Based Weather / Movie App

**Schedule:** Month 2 • Week 5 • Day 30 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P05: an interactive Weather/Movie search app using fetch(), async/await, loading/empty/error UI states, and clean DOM card rendering.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Always render explicit Loading, Empty, and Error states for async API UIs.
- Use encodeURIComponent(query) when interpolating user search terms into URLs.
- Clear previous results before rendering a new search response.
- Disable the submit button while a fetch request is in flight.

## Live Demo Code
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
