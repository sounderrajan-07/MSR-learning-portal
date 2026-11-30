# Day 94: E-Commerce Sprint 5: Admin Dashboard (Products & Orders)

**Schedule:** Month 4 • Week 16 • Day 94 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build the Admin E-Commerce Dashboard: KPI revenue cards, Product Create/Edit/Delete modal, Stock indicator, and Order Status management table.

## 2. Key Takeaways
- Protect all /admin/* frontend routes and /api/v1/admin/* endpoints by role === "admin".
- Provide instant optimistic or refetched table updates after creating/updating products.
- Highlight low-stock products (e.g. stock <= 5) for quick inventory replenishment.
- Confirm destructive product deletes before calling DELETE.

## 3. Hands-On Practice Programs
### Program 1: Low-Stock Inventory Filter
```javascript
const lowStock = (products) => products.filter(p => p.stock <= 5);
console.log(lowStock([{ title: 'A', stock: 2 }, { title: 'B', stock: 20 }]));
```
- **Expected Output:** `[{ title: 'A', stock: 2 }]`
- **Explanation:** Powers Admin low-stock alert widget.

### Program 2: Admin Order Status Updater
```javascript
// await api.patch(`/admin/orders/${orderId}/status`, { status: newStatus });
```
- **Expected Output:** `Updates order fulfillment status on backend.`
- **Explanation:** Connects Admin table dropdown to RBAC-protected endpoint.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. E-Commerce Sprint 5: Admin Dashboard
- **Admin Features:** Total Revenue / Orders / Low-Stock KPIs, Add/Edit/Delete Product form, Order Status dropdown (`paid` -> `shipped` -> `delivered`).
