# Teaching Script — Day 92: E-Commerce Sprint 3: Storefront UI, Product Filters & Cart

## Opening Hook (5 min)
"Today on Day 92, we master **E-Commerce Sprint 3: Storefront UI, Product Filters & Cart** — Build the React Storefront UI: responsive Product Grid, URL-synced Category/Price filters, Product Detail page, and Slide-over Cart Drawer."

## Concept Walkthrough
- Keep filter/search/page state in URLSearchParams for shareable storefront links.
- Show instant visual feedback (toast + cart badge count) when adding items.
- Disable "Add to Cart" clearly when product.stock === 0.
- Use responsive Grid (1 col mobile -> 3-4 cols desktop) for product cards.

## Live Coding Walkthrough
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
