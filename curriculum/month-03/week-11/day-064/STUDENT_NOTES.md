# Day 64: Params, Query Strings, Pagination & Filtering

**Schedule:** Month 3 • Week 11 • Day 64 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Extract route parameters (req.params) and query filters (req.query), and implement safe server-side pagination (page, limit, skip, totalPages) and search filtering.

## 2. Key Takeaways
- Use req.params for resource identifiers (/courses/:id) and req.query for filtering/pagination.
- Always clamp page >= 1 and cap limit (e.g. max 50) to protect DB performance.
- Calculate skip = (page - 1) * limit and totalPages = Math.ceil(total / limit).
- Return pagination metadata ({ page, limit, total, totalPages }) alongside items.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Params, Query Strings & Pagination
- **`req.params`:** URL path-இல் உள்ள ID (`/courses/:id` -> `req.params.id`).
- **`req.query`:** `?` பிறகு வரும் filter/search/pagination (`/courses?page=2&limit=10&level=beginner`).
- **Pagination Formula:** `skip = (page - 1) * limit`. `limit`-க்கு எப்போதும் max cap (எ.கா. `Math.min(limit, 50)`) வையுங்கள்!
