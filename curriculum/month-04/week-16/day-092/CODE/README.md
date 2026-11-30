# Day 92 Code Demos — E-Commerce Sprint 3: Storefront UI, Product Filters & Cart

### Program 1: Storefront ProductCard Component
```jsx
export function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock === 0;
  return (
    <div className="border rounded-xl p-4 flex flex-col justify-between">
      <div><h3 className="font-bold">{product.title}</h3><p>Rs.{product.price}</p></div>
      <button disabled={outOfStock} onClick={() => onAdd(product)}>{outOfStock ? 'Out of Stock' : 'Add to Cart'}</button>
    </div>
  );
}
```
- **Expected Output:** `Renders product card with stock-aware Add to Cart button.`
- **Explanation:** Clean storefront card component.

### Program 2: Cart Badge Count Selector
```javascript
const totalItems = (cart) => cart.reduce((s, i) => s + i.qty, 0);
console.log(totalItems([{ qty: 2 }, { qty: 3 }]));
```
- **Expected Output:** `5`
- **Explanation:** Computes navbar cart badge count accurately.
