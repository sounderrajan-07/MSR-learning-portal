# Day 48 Code Demos — Month 2 Major Lab: React Movie / Recipe Browser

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
