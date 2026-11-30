# Teaching Script — Day 64: Params, Query Strings, Pagination & Filtering

## Opening Hook (5 min)
"Today on Day 64, we master **Params, Query Strings, Pagination & Filtering** — Extract route parameters (req.params) and query filters (req.query), and implement safe server-side pagination (page, limit, skip, totalPages) and search filtering."

## Concept Walkthrough
- Use req.params for resource identifiers (/courses/:id) and req.query for filtering/pagination.
- Always clamp page >= 1 and cap limit (e.g. max 50) to protect DB performance.
- Calculate skip = (page - 1) * limit and totalPages = Math.ceil(total / limit).
- Return pagination metadata ({ page, limit, total, totalPages }) alongside items.

## Live Coding Walkthrough
### Program 1: Safe Pagination Helper
```javascript
function getPagination(query) {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(query.limit) || 10));
  return { page, limit, skip: (page - 1) * limit };
}
console.log(getPagination({ page: '3', limit: '200' }));
```
- **Expected Output:** `{ page: 3, limit: 50, skip: 100 }`
- **Explanation:** Prevents negative pages and caps limit at 50.

### Program 2: Filtering & Sorting In-Memory Demo
```javascript
const items = [{ title: 'React', level: 'mid' }, { title: 'HTML', level: 'beginner' }];
const level = 'beginner';
console.log(items.filter(i => !level || i.level === level));
```
- **Expected Output:** `[{ title: 'HTML', level: 'beginner' }]`
- **Explanation:** Applies optional query filter cleanly.
