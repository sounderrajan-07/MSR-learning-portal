# Quiz — Day 54: Mini Project Lab: Shopping Cart UI (State + Validation)

**Q1.** What should happen when item quantity is decremented from 1 to 0?
   A) Become -1
   B) Remove item from cart
   C) Crash
   D) Reset cart

**Q2.** Which combination best handles cart state + checkout form?
   A) Zustand/RTK + RHF/Zod
   B) alert() + var
   C) CSS Grid only
   D) document.write

**Q3.** How should subtotal and tax be computed?
   A) Stored in separate useState
   B) Derived from cart items array
   C) Hardcoded
   D) In CSS

**Q4.** Which Zod rule validates a 6-digit pincode?
   A) z.string().regex(/^\d{6}$/)
   B) z.boolean()
   C) z.array()
   D) z.date()

**Q5.** When should the cart be cleared during checkout?
   A) Before validation
   B) After valid submission succeeds
   C) On page load
   D) On input focus

---
## Answer Key
- **Q1:** B (Remove item from cart)
- **Q2:** A (Zustand/RTK + RHF/Zod)
- **Q3:** B (Derived from cart items array)
- **Q4:** A (z.string().regex(/^\d{6}$/))
- **Q5:** B (After valid submission succeeds)
