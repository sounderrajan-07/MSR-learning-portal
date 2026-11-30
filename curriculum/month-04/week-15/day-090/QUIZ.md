# Quiz — Day 90: E-Commerce Sprint 1: DB Schema, Auth & Product Catalog API

**Q1.** Which middleware protects POST /api/v1/products?
   A) cors only
   B) protect + requireRole("admin")
   C) morgan only
   D) none

**Q2.** Why store a numeric stock field on Product?
   A) Prevents overselling out-of-stock items
   B) For CSS layout
   C) For JWT
   D) For sorting

**Q3.** What should GET /api/v1/products return?
   A) All 100,000 rows unpaginated
   B) Paginated items + total/totalPages metadata
   C) Admin passwords
   D) HTML

**Q4.** Why seed sample products in Sprint 1?
   A) Allows immediate testing of filters, cart, and UI
   B) Required by Node
   C) Replaces DB
   D) Avoids Git

**Q5.** Which field makes product URLs SEO-friendly (/products/mechanical-keyboard)?
   A) _id
   B) slug
   C) stock
   D) createdAt

---
## Answer Key
- **Q1:** B (protect + requireRole("admin"))
- **Q2:** A (Prevents overselling out-of-stock items)
- **Q3:** B (Paginated items + total/totalPages metadata)
- **Q4:** A (Allows immediate testing of filters, cart, and UI)
- **Q5:** B (slug)
