# Day 125 Code Demos — Building Core CRUD Endpoints & Validation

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
