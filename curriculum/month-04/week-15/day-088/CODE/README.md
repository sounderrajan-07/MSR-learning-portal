# Day 88 Code Demos — Search, Multi-Filter, Sorting & Server-Side Pagination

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
