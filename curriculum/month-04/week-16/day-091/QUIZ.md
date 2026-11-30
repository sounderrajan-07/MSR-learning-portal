# Quiz — Day 91: E-Commerce Sprint 2: Cart, Checkout & Order Management API

**Q1.** Why snapshot product price inside each Order item?
   A) So future price changes do not corrupt historical order totals
   B) Faster CSS
   C) Required by JWT
   D) Saves 1 byte

**Q2.** When should the user cart be cleared during checkout?
   A) Before stock check
   B) After Order creation succeeds
   C) On login
   D) Never

**Q3.** Who can view GET /api/v1/orders/:id?
   A) Anyone
   B) Only the order owner or an admin
   C) Any logged-in student
   D) Search engines

**Q4.** What happens if requested qty exceeds product.stock?
   A) Proceed with negative stock
   B) Reject with 400 Bad Request
   C) Set qty to 0
   D) Delete product

**Q5.** Who should be allowed to mark an order as "shipped"?
   A) Any customer
   B) Admin only
   C) Unauthenticated user
   D) Vite

---
## Answer Key
- **Q1:** A (So future price changes do not corrupt historical order totals)
- **Q2:** B (After Order creation succeeds)
- **Q3:** B (Only the order owner or an admin)
- **Q4:** B (Reject with 400 Bad Request)
- **Q5:** B (Admin only)
