# Trainer Notes — Day 54: Mini Project Lab: Shopping Cart UI (State + Validation)

**Schedule:** Month 3 • Week 9 • Day 54 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P08: a complete Shopping Cart & Checkout UI integrating Zustand/RTK cart state (add, qty +/-, remove, coupon) with React Hook Form + Zod checkout validation.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Separate cart state management (Zustand/RTK) from checkout form validation (RHF + Zod).
- Clamp item quantity to >= 1 or remove item when decremented to 0.
- Derive subtotal, tax, and grand total from cart items rather than storing duplicates.
- Clear cart and show confirmation summary only after Zod validation passes.

## Live Demo Code
### Program 1: Immutable Quantity Increment/Decrement
```javascript
const updateQty = (items, id, delta) =>
  items.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0);
```
- **Expected Output:** `Adjusts quantity and auto-removes items when qty reaches 0.`
- **Explanation:** Concise, bug-free cart quantity helper.

### Program 2: Indian Pincode Checkout Zod Rule
```javascript
// pincode: z.string().regex(/^\d{6}$/, 'Enter valid 6-digit pincode')
```
- **Expected Output:** `Validates 6-digit numeric pincode format.`
- **Explanation:** Regex validation inside Zod checkout schema.
