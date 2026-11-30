# Solutions — Day 67: MVC Architecture: Separating Routes, Controllers & Services

### Program 1: Clean Service Function (No req/res)
```javascript
export function calculateInvoiceTotal(subtotal, discountPct = 0, gstPct = 18) {
  const discounted = subtotal * (1 - discountPct / 100);
  const tax = Number((discounted * (gstPct / 100)).toFixed(2));
  return { subtotal, tax, total: Number((discounted + tax).toFixed(2)) };
}
console.log(calculateInvoiceTotal(1000, 10));
```
- **Expected Output:** `{ subtotal: 1000, tax: 162, total: 1062 }`
- **Explanation:** Pure service logic easy to unit test without HTTP mocks.

### Program 2: Thin Controller Calling Service
```javascript
// export const getQuote = asyncHandler(async (req, res) => {
//   const quote = calculateInvoiceTotal(Number(req.query.amount));
//   res.json({ success: true, data: quote });
// });
```
- **Expected Output:** `Thin controller delegates math to service.`
- **Explanation:** Keeps controllers concise and readable.
