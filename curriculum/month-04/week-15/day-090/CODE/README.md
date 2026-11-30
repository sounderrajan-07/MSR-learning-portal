# Day 90 Code Demos — E-Commerce Sprint 1: DB Schema, Auth & Product Catalog API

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
