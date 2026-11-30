# Teaching Script — Day 54: Mini Project Lab: Shopping Cart UI (State + Validation)

## Opening Hook (5 min)
"Today on Day 54, we master **Mini Project Lab: Shopping Cart UI (State + Validation)** — Build P08: a complete Shopping Cart & Checkout UI integrating Zustand/RTK cart state (add, qty +/-, remove, coupon) with React Hook Form + Zod checkout validation."

## Concept Walkthrough
- Separate cart state management (Zustand/RTK) from checkout form validation (RHF + Zod).
- Clamp item quantity to >= 1 or remove item when decremented to 0.
- Derive subtotal, tax, and grand total from cart items rather than storing duplicates.
- Clear cart and show confirmation summary only after Zod validation passes.

## Live Coding Walkthrough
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
