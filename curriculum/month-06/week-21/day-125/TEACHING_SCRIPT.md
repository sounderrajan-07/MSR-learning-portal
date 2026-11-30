# Teaching Script — Day 125: Building Core CRUD Endpoints & Validation

## Opening Hook (5 min)
"Today on Day 125, we master **Building Core CRUD Endpoints & Validation** — Implement Capstone Sprint 1 core domain CRUD APIs with Zod request validation, server-side pagination/filtering, and clean ApiResponse / ApiError envelopes."

## Concept Walkthrough
- Validate every POST/PATCH payload with Zod before touching the database.
- Use pagination and explicit field selection on all list endpoints.
- Keep controllers thin by delegating complex logic to services.
- Return 201 on creates and 404 when target IDs do not exist.

## Live Coding Walkthrough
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
