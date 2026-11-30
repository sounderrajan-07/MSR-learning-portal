# Day 90: E-Commerce Sprint 1: DB Schema, Auth & Product Catalog API

**Schedule:** Month 4 • Week 15 • Day 90 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Kick off P14 (Full MERN E-Commerce): design User, Product, Cart, and Order schemas, wire JWT Auth + Admin RBAC, and implement paginated Product Catalog CRUD endpoints.

## 2. Key Takeaways
- Design normalized Product, Cart, and Order models before writing UI.
- Protect Admin product creation/editing routes with protect + requireRole("admin").
- Seed realistic sample products so frontend sprints can test immediately.
- Verify catalog pagination and filtering in Postman.

## 3. Hands-On Practice Programs
### Program 1: E-Commerce Product Stock Guard
```javascript
function assertStock(product, requestedQty) {
  if (product.stock < requestedQty) throw new Error(`Only ${product.stock} left for ${product.title}`);
  return true;
}
console.log(assertStock({ title: 'Keyboard', stock: 5 }, 2));
```
- **Expected Output:** `true`
- **Explanation:** Validates inventory availability before checkout.

### Program 2: Product Filter Builder
```javascript
function buildProductFilter({ category, maxPrice }) {
  const f = {};
  if (category) f.category = category;
  if (maxPrice) f.price = { lte: Number(maxPrice) };
  return f;
}
console.log(buildProductFilter({ category: 'Electronics', maxPrice: '2000' }));
```
- **Expected Output:** `{ category: 'Electronics', price: { lte: 2000 } }`
- **Explanation:** Builds clean query filters from URL params.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. E-Commerce Sprint 1 (P14): Schema, Auth & Catalog API
- **Entities:** `User`, `Product` (title, slug, price, stock, category, images), `Cart`, `Order`.
- **Sprint 1 Goal:** Auth API + Product Catalog API (`GET /products` with search/category/sort/pagination + Admin `POST/PATCH/DELETE`).
