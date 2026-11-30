# Quiz — Day 93: E-Commerce Sprint 4: Checkout Flow & Order History

**Q1.** What should happen if an unauthenticated user clicks "Proceed to Checkout"?
   A) Show blank page
   B) Redirect to /login and return to /checkout after sign-in
   C) Allow anonymous payment
   D) Clear cart

**Q2.** What should happen if a user visits /checkout with an empty cart?
   A) Submit empty order
   B) Redirect to /products or show empty-cart message
   C) Crash
   D) Log user out

**Q3.** When should frontend cart state be cleared?
   A) Before clicking Pay
   B) After POST /orders succeeds
   C) On form error
   D) On page load

**Q4.** What should Order History display per order?
   A) Order ID, date, status badge, items, total
   B) Other users’ orders
   C) JWT secret
   D) DB URI

**Q5.** Which library validates shipping address fields cleanly in React?
   A) React Hook Form + Zod
   B) Morgan
   C) Helmet
   D) Multer

---
## Answer Key
- **Q1:** B (Redirect to /login and return to /checkout after sign-in)
- **Q2:** B (Redirect to /products or show empty-cart message)
- **Q3:** B (After POST /orders succeeds)
- **Q4:** A (Order ID, date, status badge, items, total)
- **Q5:** A (React Hook Form + Zod)
