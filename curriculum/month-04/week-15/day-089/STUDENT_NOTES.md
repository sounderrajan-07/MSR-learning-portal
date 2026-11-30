# Day 89: Email Notifications (Nodemailer) & Payment Gateway Concepts

**Schedule:** Month 4 • Week 15 • Day 89 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Send transactional emails (welcome, password reset, receipt) via Nodemailer SMTP, and understand secure server-side Payment Gateway order creation + webhook signature verification.

## 2. Key Takeaways
- Always compute order totals server-side from database product prices — never trust client prices.
- Verify payment gateway webhook/HMAC signatures before marking orders as paid.
- Keep SMTP and payment secret keys strictly in server .env variables.
- Support a clean mock/fallback email log mode in local development.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Nodemailer & Payment Gateway Concepts
- **Nodemailer:** SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) `.env`-இல் வைத்து welcome/OTP/invoice emails அனுப்பலாம்.
- **Payment Security Rule:** பொருளின் விலையை **ஒருபோதும் frontend-லிருந்து நம்பக்கூடாது**! Backend DB-இலிருந்தே விலையை எடுத்து Razorpay/Stripe order உருவாக்கி, **Webhook/HMAC signature** சரிபார்த்த பிறகே order status = `paid` ஆக்க வேண்டும்!
