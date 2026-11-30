# Teaching Script — Day 67: MVC Architecture: Separating Routes, Controllers & Services

## Opening Hook (5 min)
"Today on Day 67, we master **MVC Architecture: Separating Routes, Controllers & Services** — Refactor growing Express backends into clean layered architecture: Routes (HTTP mapping) -> Controllers (req/res) -> Services (business logic) -> Models (data access)."

## Concept Walkthrough
- Routes map URLs and attach auth/validation middlewares.
- Controllers translate HTTP requests into service calls and format HTTP responses.
- Services hold reusable business logic independent of Express req/res objects.
- Models encapsulate database schemas and queries.

## Live Coding Walkthrough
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
