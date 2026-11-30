# Day 54 Code Demos — Mini Project Lab: Shopping Cart UI (State + Validation)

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
