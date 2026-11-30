# Solutions — Day 91: E-Commerce Sprint 2: Cart, Checkout & Order Management API

### Program 1: Order Line-Item Snapshot Builder
```javascript
const toOrderItem = (product, qty) => ({
  productId: product.id,
  title: product.title,
  unitPrice: product.price,
  qty,
  lineTotal: product.price * qty,
});
console.log(toOrderItem({ id: 'p1', title: 'Mouse', price: 799 }, 2));
```
- **Expected Output:** `{ productId: 'p1', title: 'Mouse', unitPrice: 799, qty: 2, lineTotal: 1598 }`
- **Explanation:** Snapshots price at purchase time so future catalog edits never alter past orders.

### Program 2: Order Status Transition Guard
```javascript
const NEXT_STATUS = { pending: ['paid', 'cancelled'], paid: ['shipped'], shipped: ['delivered'] };
console.log('Can ship paid order:', NEXT_STATUS.paid.includes('shipped'));
```
- **Expected Output:** `Can ship paid order: true`
- **Explanation:** Prevents invalid backward order state transitions.
