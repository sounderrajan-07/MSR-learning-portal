# Teaching Script — Day 48: Month 2 Major Lab: React Movie / Recipe Browser

## Opening Hook (5 min)
"Today on Day 48, we master **Month 2 Major Lab: React Movie / Recipe Browser** — Ship P07: a multi-page React Movie/Recipe Browser combining Vite, Tailwind CSS, React Router dynamic routes, useDebounce search, custom hooks, Favorites Context + localStorage, and async loading/error states."

## Concept Walkthrough
- Combines React Router, Context API, custom hooks, and async API fetching in one SPA.
- Debounce search queries to avoid redundant API calls while typing.
- Persist user favorites in Context backed by localStorage.
- Verify dynamic /item/:id navigation and browser refresh on Vercel.

## Live Coding Walkthrough
### Program 1: Favorites Context Reducer Pattern
```jsx
const toggleFavorite = (item) => {
  setFavs(prev => prev.some(f => f.id === item.id) ? prev.filter(f => f.id !== item.id) : [...prev, item]);
};
```
- **Expected Output:** `Adds or removes an item from favorites immutably.`
- **Explanation:** Powers bookmark/favorite toggles across browse and detail pages.

### Program 2: Detail Route Lookup Guard
```jsx
if (loading) return <DetailSkeleton />;
if (error || !item) return <ErrorBanner message={error || 'Item not found'} />;
```
- **Expected Output:** `Handles loading and 404 item states gracefully on /item/:id.`
- **Explanation:** Prevents null-property crashes on direct detail URL visits.
