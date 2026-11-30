# Day 125: Building Core CRUD Endpoints & Validation

**Schedule:** Month 6 • Week 21 • Day 125 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Implement Capstone Sprint 1 core domain CRUD APIs with Zod request validation, server-side pagination/filtering, and clean ApiResponse / ApiError envelopes.

## 2. Key Takeaways
- Validate every POST/PATCH payload with Zod before touching the database.
- Use pagination and explicit field selection on all list endpoints.
- Keep controllers thin by delegating complex logic to services.
- Return 201 on creates and 404 when target IDs do not exist.

## 3. Hands-On Practice Programs
### Program 1: Validated Create Controller
```javascript
// export const createItem = asyncHandler(async (req, res) => {
//   const item = await Item.create({ ...req.body, owner: req.user._id });
//   res.status(201).json({ success: true, data: item });
// });
console.log('Always bind owner from req.user, never req.body');
```
- **Expected Output:** `Always bind owner from req.user, never req.body`
- **Explanation:** Prevents spoofing resource ownership via request body.

### Program 2: Safe Pagination Metadata
```javascript
const meta = (total, page, limit) => ({ total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) });
console.log(meta(23, 1, 10));
```
- **Expected Output:** `{ total: 23, page: 1, limit: 10, totalPages: 3 }`
- **Explanation:** Consistent pagination metadata for frontend paginators.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Capstone Core CRUD & Validation
- **Clean Pipeline:** `protect` -> `validateBody(schema)` -> `asyncHandler(controller)` -> `service` -> `ApiResponse`.
- **Edge Cases:** Empty search, invalid ID (404), unauthorized edit (403).
