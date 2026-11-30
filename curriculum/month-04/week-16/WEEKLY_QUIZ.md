# Week 16 Assessment Quiz (Days 91–96)

**Q1. (Day 91)** Why snapshot product price inside each Order item?
   A) So future price changes do not corrupt historical order totals
   B) Faster CSS
   C) Required by JWT
   D) Saves 1 byte

**Q2. (Day 91)** When should the user cart be cleared during checkout?
   A) Before stock check
   B) After Order creation succeeds
   C) On login
   D) Never

**Q3. (Day 91)** Who can view GET /api/v1/orders/:id?
   A) Anyone
   B) Only the order owner or an admin
   C) Any logged-in student
   D) Search engines

**Q4. (Day 92)** What should the Add to Cart button show when product.stock === 0?
   A) Add anyway
   B) Disabled "Out of Stock" state
   C) Delete card
   D) 404

**Q5. (Day 92)** How is navbar cart badge count computed?
   A) Sum of item.qty across cart items
   B) Array length only
   C) Hardcoded 1
   D) Product stock

**Q6. (Day 92)** Which layout displays product cards cleanly across mobile and desktop?
   A) grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
   B) table
   C) float: left
   D) position: fixed

**Q7. (Day 93)** What should happen if an unauthenticated user clicks "Proceed to Checkout"?
   A) Show blank page
   B) Redirect to /login and return to /checkout after sign-in
   C) Allow anonymous payment
   D) Clear cart

**Q8. (Day 93)** What should happen if a user visits /checkout with an empty cart?
   A) Submit empty order
   B) Redirect to /products or show empty-cart message
   C) Crash
   D) Log user out

**Q9. (Day 93)** When should frontend cart state be cleared?
   A) Before clicking Pay
   B) After POST /orders succeeds
   C) On form error
   D) On page load

**Q10. (Day 94)** Who should access the Admin Products & Orders dashboard?
   A) All logged-in users
   B) Users with role === "admin" only
   C) Guests
   D) First registered user

**Q11. (Day 94)** Why add a confirmation dialog before deleting a product?
   A) Prevents accidental destructive deletions
   B) Required by HTTP
   C) Speeds up DB
   D) Fixes CSS

**Q12. (Day 94)** What threshold helps Admins spot low-stock items early?
   A) stock <= 5
   B) stock > 100
   C) price < 10
   D) slug === ""

**Q13. (Day 95)** What viewport widths should responsive QA always verify?
   A) 1280px only
   B) 375px (mobile), 768px (tablet), 1280px (desktop)
   C) 5000px
   D) 100px

**Q14. (Day 95)** What does a React Error Boundary catch?
   A) CSS typos
   B) Unhandled JavaScript errors during rendering in child components
   C) Network 404s
   D) SQL syntax

**Q15. (Day 95)** Why test direct browser refresh on nested routes like /admin/orders?
   A) Verifies SPA rewrite rules return index.html instead of 404
   B) Clears localStorage
   C) Tests bcrypt
   D) Minifies JS

**Q16. (Day 96)** What is the very first endpoint to check after deploying an Express API?
   A) /api/v1/health
   B) /favicon.ico
   C) /admin/delete
   D) /robots.txt

**Q17. (Day 96)** Why must production deployments use HTTPS?
   A) Encrypts JWTs, cookies, and credentials in transit
   B) Makes CSS colorful
   C) Required for HTML5
   D) Adds RAM

**Q18. (Day 96)** What happens if DATABASE_URL is missing in Vercel Environment Variables?
   A) API fails with 500 on DB connection
   B) Auto-creates SQLite
   C) Runs in CSS
   D) Ignores auth

