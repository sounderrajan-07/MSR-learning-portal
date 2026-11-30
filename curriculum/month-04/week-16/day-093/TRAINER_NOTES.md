# Trainer Notes — Day 93: E-Commerce Sprint 4: Checkout Flow & Order History

**Schedule:** Month 4 • Week 16 • Day 93 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build the authenticated Checkout page (shipping validation with RHF + Zod, order summary, payment confirmation) and Student Order History + Printable Receipt view.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Require authentication before entering /checkout (redirect to /login with return path).
- Guard /checkout against empty carts by redirecting back to /products.
- Display clear order confirmation ID and status after checkout succeeds.
- Render chronological Order History with status pills for customers.

## Live Demo Code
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
