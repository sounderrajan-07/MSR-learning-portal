# Day 88: Search, Multi-Filter, Sorting & Server-Side Pagination

**Schedule:** Month 4 • Week 15 • Day 88 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build scalable catalog APIs supporting keyword search, multi-criteria filtering (category, price range), dynamic sort allowlists, and paginated metadata synced with React URLSearchParams.

## 2. Key Takeaways
- Sync React filter, search, and page state with URLSearchParams for shareable URLs.
- Validate sort fields against an explicit allowlist on the backend.
- Run countDocuments(filter) and find(filter) concurrently with Promise.all().
- Debounce search input on the frontend before updating query params.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Search, Multi-Filter, Sorting & Pagination
- **URL Search Params:** React-இல் `useSearchParams()` பயன்படுத்தினால் filter/page state URL-இல் சேமிக்கப்படும் (share/refresh செய்தாலும் மாறாது!).
- **Sort Allowlist:** User அனுப்பும் `?sort=price` மதிப்பை allowlist-உடன் சரிபார்த்தே DB-இல் போட வேண்டும்.
