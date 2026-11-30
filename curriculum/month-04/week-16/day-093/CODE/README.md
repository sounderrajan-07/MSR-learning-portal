# Day 93 Code Demos — E-Commerce Sprint 4: Checkout Flow & Order History

### Program 1: Empty Cart Checkout Guard
```jsx
// if (cartItems.length === 0) return <Navigate to="/products" replace />;
```
- **Expected Output:** `Prevents submitting empty checkout orders.`
- **Explanation:** Clean declarative guard on CheckoutPage.

### Program 2: Order Status Pill Map
```javascript
const ORDER_COLORS = { pending: 'amber', paid: 'blue', shipped: 'indigo', delivered: 'emerald', cancelled: 'rose' };
console.log(ORDER_COLORS.delivered);
```
- **Expected Output:** `emerald`
- **Explanation:** Maps order status to semantic badge colors.
