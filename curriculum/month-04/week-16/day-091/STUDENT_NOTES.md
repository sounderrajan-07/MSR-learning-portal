# Day 91: E-Commerce Sprint 2: Cart, Checkout & Order Management API

**Schedule:** Month 4 • Week 16 • Day 91 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build server-side Cart endpoints, atomic stock checks, server-calculated Order creation with price snapshots, and user Order History + Admin order status transitions.

## 2. Key Takeaways
- Snapshot item title and unitPrice inside Order items at purchase time.
- Recompute totals server-side and verify stock before confirming an Order.
- Clear the user cart only after the Order record is saved successfully.
- Enforce valid order status transitions on Admin PATCH /orders/:id/status.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. E-Commerce Sprint 2: Cart & Order API
- **Price Snapshot:** Order உருவாக்கும்போது Product-இன் தற்போதைய விலையை Order item-இல் copy செய்து சேமிக்க வேண்டும் (பின்னர் விலை மாறினாலும் பழைய invoice மாறக்கூடாது!).
- **Order Status Flow:** `pending` -> `paid` -> `shipped` -> `delivered`.
