# Trainer Notes — Day 88: Search, Multi-Filter, Sorting & Server-Side Pagination

**Schedule:** Month 4 • Week 15 • Day 88 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build scalable catalog APIs supporting keyword search, multi-criteria filtering (category, price range), dynamic sort allowlists, and paginated metadata synced with React URLSearchParams.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Sync React filter, search, and page state with URLSearchParams for shareable URLs.
- Validate sort fields against an explicit allowlist on the backend.
- Run countDocuments(filter) and find(filter) concurrently with Promise.all().
- Debounce search input on the frontend before updating query params.

## Live Demo Code
### Program 1: Safe Sort Allowlist Mapper
```javascript
const SORT_MAP = { newest: { createdAt: -1 }, price_asc: { price: 1 }, price_desc: { price: -1 } };
const getSort = (key) => SORT_MAP[key] || SORT_MAP.newest;
console.log(getSort('price_asc'), getSort('malicious'));
```
- **Expected Output:** `{ price: 1 } { createdAt: -1 }`
- **Explanation:** Prevents arbitrary field injection in sort queries.

### Program 2: Concurrent Data + Count Query
```javascript
// const [items, total] = await Promise.all([
//   Product.find(filter).sort(sort).skip(skip).limit(limit).lean(),
//   Product.countDocuments(filter),
// ]);
```
- **Expected Output:** `Fetches page items and total count in one parallel round-trip.`
- **Explanation:** Halves database latency for paginated endpoints.
