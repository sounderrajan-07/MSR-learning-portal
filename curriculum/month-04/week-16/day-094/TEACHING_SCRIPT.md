# Teaching Script — Day 94: E-Commerce Sprint 5: Admin Dashboard (Products & Orders)

## Opening Hook (5 min)
"Today on Day 94, we master **E-Commerce Sprint 5: Admin Dashboard (Products & Orders)** — Build the Admin E-Commerce Dashboard: KPI revenue cards, Product Create/Edit/Delete modal, Stock indicator, and Order Status management table."

## Concept Walkthrough
- Protect all /admin/* frontend routes and /api/v1/admin/* endpoints by role === "admin".
- Provide instant optimistic or refetched table updates after creating/updating products.
- Highlight low-stock products (e.g. stock <= 5) for quick inventory replenishment.
- Confirm destructive product deletes before calling DELETE.

## Live Coding Walkthrough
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
