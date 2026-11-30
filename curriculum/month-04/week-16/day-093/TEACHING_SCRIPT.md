# Teaching Script — Day 93: E-Commerce Sprint 4: Checkout Flow & Order History

## Opening Hook (5 min)
"Today on Day 93, we master **E-Commerce Sprint 4: Checkout Flow & Order History** — Build the authenticated Checkout page (shipping validation with RHF + Zod, order summary, payment confirmation) and Student Order History + Printable Receipt view."

## Concept Walkthrough
- Require authentication before entering /checkout (redirect to /login with return path).
- Guard /checkout against empty carts by redirecting back to /products.
- Display clear order confirmation ID and status after checkout succeeds.
- Render chronological Order History with status pills for customers.

## Live Coding Walkthrough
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
