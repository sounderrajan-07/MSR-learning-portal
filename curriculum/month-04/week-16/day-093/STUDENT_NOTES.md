# Day 93: E-Commerce Sprint 4: Checkout Flow & Order History

**Schedule:** Month 4 • Week 16 • Day 93 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build the authenticated Checkout page (shipping validation with RHF + Zod, order summary, payment confirmation) and Student Order History + Printable Receipt view.

## 2. Key Takeaways
- Require authentication before entering /checkout (redirect to /login with return path).
- Guard /checkout against empty carts by redirecting back to /products.
- Display clear order confirmation ID and status after checkout succeeds.
- Render chronological Order History with status pills for customers.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. E-Commerce Sprint 4: Checkout & Order History
- **Checkout Flow:** Protected route -> Shipping address (RHF + Zod) -> Order Review -> `POST /api/v1/orders` -> Clear Cart -> Order Confirmation page.
- **Order History:** `/orders` பக்கத்தில் முந்தைய orders, status badges (`paid`, `shipped`, `delivered`), மற்றும் items பட்டியல்.
