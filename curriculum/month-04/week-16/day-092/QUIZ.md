# Quiz — Day 92: E-Commerce Sprint 3: Storefront UI, Product Filters & Cart

**Q1.** What should the Add to Cart button show when product.stock === 0?
   A) Add anyway
   B) Disabled "Out of Stock" state
   C) Delete card
   D) 404

**Q2.** How is navbar cart badge count computed?
   A) Sum of item.qty across cart items
   B) Array length only
   C) Hardcoded 1
   D) Product stock

**Q3.** Which layout displays product cards cleanly across mobile and desktop?
   A) grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
   B) table
   C) float: left
   D) position: fixed

**Q4.** Why debounce storefront search inputs?
   A) Avoids firing API requests on every single keystroke
   B) Improves font
   C) Clears cart
   D) Prevents login

**Q5.** Where should cart drawer state be accessible?
   A) Only on Home
   B) Globally via Context or Zustand
   C) In .env
   D) In CSS

---
## Answer Key
- **Q1:** B (Disabled "Out of Stock" state)
- **Q2:** A (Sum of item.qty across cart items)
- **Q3:** A (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4)
- **Q4:** A (Avoids firing API requests on every single keystroke)
- **Q5:** B (Globally via Context or Zustand)
