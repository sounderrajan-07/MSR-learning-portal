# Trainer Notes — Day 89: Email Notifications (Nodemailer) & Payment Gateway Concepts

**Schedule:** Month 4 • Week 15 • Day 89 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Send transactional emails (welcome, password reset, receipt) via Nodemailer SMTP, and understand secure server-side Payment Gateway order creation + webhook signature verification.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Always compute order totals server-side from database product prices — never trust client prices.
- Verify payment gateway webhook/HMAC signatures before marking orders as paid.
- Keep SMTP and payment secret keys strictly in server .env variables.
- Support a clean mock/fallback email log mode in local development.

## Live Demo Code
### Program 1: Server-Side Order Total Calculator
```javascript
function computeOrderTotal(dbProducts, cartItems) {
  return cartItems.reduce((sum, item) => {
    const prod = dbProducts.find(p => p.id === item.productId);
    if (!prod) throw new Error('Invalid product');
    return sum + prod.price * Math.max(1, item.qty);
  }, 0);
}
console.log(computeOrderTotal([{ id: '1', price: 500 }], [{ productId: '1', qty: 2 }]));
```
- **Expected Output:** `1000`
- **Explanation:** Never trusts client-submitted prices during checkout.

### Program 2: HMAC Signature Verification Concept
```javascript
import crypto from 'node:crypto';
const sign = (payload, secret) => crypto.createHmac('sha256', secret).update(payload).digest('hex');
console.log('Sig length:', sign('order_1|pay_1', 'secret').length);
```
- **Expected Output:** `Sig length: 64`
- **Explanation:** Demonstrates SHA-256 HMAC verification used by Razorpay/Stripe webhooks.
