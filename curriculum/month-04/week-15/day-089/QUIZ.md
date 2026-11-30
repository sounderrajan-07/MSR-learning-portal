# Quiz — Day 89: Email Notifications (Nodemailer) & Payment Gateway Concepts

**Q1.** Where must final checkout prices be calculated before creating a payment order?
   A) In React state
   B) In localStorage
   C) On the backend server from DB prices
   D) In URL query

**Q2.** How do payment gateways prove a webhook request genuinely came from them?
   A) User-Agent header
   B) Cryptographic HMAC signature verification
   C) Cookie
   D) IP city

**Q3.** Which Node library sends SMTP transactional emails?
   A) multer
   B) nodemailer
   C) helmet
   D) zod

**Q4.** Why verify payment signature before granting course access?
   A) Prevents forged client "success" calls without real payment
   B) Faster CSS
   C) Smaller JSON
   D) Required by Vite

**Q5.** Where should SMTP_PASS and RAZORPAY_KEY_SECRET live?
   A) client/src/
   B) Server .env only
   C) README.md
   D) index.html

---
## Answer Key
- **Q1:** C (On the backend server from DB prices)
- **Q2:** B (Cryptographic HMAC signature verification)
- **Q3:** B (nodemailer)
- **Q4:** A (Prevents forged client "success" calls without real payment)
- **Q5:** B (Server .env only)
