# Trainer Notes — Day 67: MVC Architecture: Separating Routes, Controllers & Services

**Schedule:** Month 3 • Week 12 • Day 67 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Refactor growing Express backends into clean layered architecture: Routes (HTTP mapping) -> Controllers (req/res) -> Services (business logic) -> Models (data access).
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Routes map URLs and attach auth/validation middlewares.
- Controllers translate HTTP requests into service calls and format HTTP responses.
- Services hold reusable business logic independent of Express req/res objects.
- Models encapsulate database schemas and queries.

## Live Demo Code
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
