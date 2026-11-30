# Trainer Notes — Day 94: E-Commerce Sprint 5: Admin Dashboard (Products & Orders)

**Schedule:** Month 4 • Week 16 • Day 94 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build the Admin E-Commerce Dashboard: KPI revenue cards, Product Create/Edit/Delete modal, Stock indicator, and Order Status management table.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Protect all /admin/* frontend routes and /api/v1/admin/* endpoints by role === "admin".
- Provide instant optimistic or refetched table updates after creating/updating products.
- Highlight low-stock products (e.g. stock <= 5) for quick inventory replenishment.
- Confirm destructive product deletes before calling DELETE.

## Live Demo Code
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
