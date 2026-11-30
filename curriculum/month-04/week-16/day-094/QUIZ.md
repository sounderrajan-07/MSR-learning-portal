# Quiz — Day 94: E-Commerce Sprint 5: Admin Dashboard (Products & Orders)

**Q1.** Who should access the Admin Products & Orders dashboard?
   A) All logged-in users
   B) Users with role === "admin" only
   C) Guests
   D) First registered user

**Q2.** Why add a confirmation dialog before deleting a product?
   A) Prevents accidental destructive deletions
   B) Required by HTTP
   C) Speeds up DB
   D) Fixes CSS

**Q3.** What threshold helps Admins spot low-stock items early?
   A) stock <= 5
   B) stock > 100
   C) price < 10
   D) slug === ""

**Q4.** What should happen after Admin updates an order status?
   A) Update UI list / refetch orders and show success toast
   B) Log admin out
   C) Clear products
   D) Reload browser

**Q5.** Which HTTP method best fits updating only order.status?
   A) GET
   B) POST
   C) PATCH
   D) HEAD

---
## Answer Key
- **Q1:** B (Users with role === "admin" only)
- **Q2:** A (Prevents accidental destructive deletions)
- **Q3:** A (stock <= 5)
- **Q4:** A (Update UI list / refetch orders and show success toast)
- **Q5:** C (PATCH)
