# Solutions — Day 94: E-Commerce Sprint 5: Admin Dashboard (Products & Orders)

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
