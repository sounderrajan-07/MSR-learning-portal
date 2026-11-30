# Day 89 Code Demos — Email Notifications (Nodemailer) & Payment Gateway Concepts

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
