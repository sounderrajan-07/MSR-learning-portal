# Day 30: Mini Project Lab: API-Based Weather / Movie App

**Schedule:** Month 2 • Week 5 • Day 30 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P05: an interactive Weather/Movie search app using fetch(), async/await, loading/empty/error UI states, and clean DOM card rendering.

## 2. Key Takeaways
- Always render explicit Loading, Empty, and Error states for async API UIs.
- Use encodeURIComponent(query) when interpolating user search terms into URLs.
- Clear previous results before rendering a new search response.
- Disable the submit button while a fetch request is in flight.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P05): API Weather / Movie App
- **3 Essential UI States:** Loading spinner -> Success results -> Empty/Error message.
- **URL Encoding:** Search query-ஐ `encodeURIComponent(query)` செய்து API URL-இல் சேர்க்கவும்.
- **Abort / Debounce:** பயனர் வேகமாக type செய்யும்போது தேவையற்ற API calls-ஐத் தவிர்க்கலாம்.
