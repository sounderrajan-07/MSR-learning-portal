# Day 67: MVC Architecture: Separating Routes, Controllers & Services

**Schedule:** Month 3 • Week 12 • Day 67 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Refactor growing Express backends into clean layered architecture: Routes (HTTP mapping) -> Controllers (req/res) -> Services (business logic) -> Models (data access).

## 2. Key Takeaways
- Routes map URLs and attach auth/validation middlewares.
- Controllers translate HTTP requests into service calls and format HTTP responses.
- Services hold reusable business logic independent of Express req/res objects.
- Models encapsulate database schemas and queries.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. MVC / Layered Architecture
- **Routes:** URL path & middleware மட்டும் (`router.post('/login', validate, login)`).
- **Controllers:** `req.body`, `req.params` எடுத்து Service-ஐ அழைத்து `res.json()` அனுப்பும்.
- **Services:** Pure business logic (XP கணக்கிடுதல், invoice உருவாக்குதல்) — HTTP `req`/`res` சார்ந்து இருக்காது!
