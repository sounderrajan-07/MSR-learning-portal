# Day 128 Code Demos — Building Primary User Workflows & Forms

### Program 1: Pre-filling RHF Edit Modal
```jsx
// useEffect(() => { reset(editingItem || { title: '', priority: 'medium' }); }, [editingItem, reset]);
```
- **Expected Output:** `Populates form fields cleanly when switching between Create and Edit.`
- **Explanation:** Avoids stale form values across modal opens.

### Program 2: Optimistic Delete Rollback Pattern
```javascript
// const prev = items; setItems(items.filter(i => i.id !== id));
// try { await api.delete(`/items/${id}`); } catch { setItems(prev); toast.error('Delete failed'); }
```
- **Expected Output:** `Instant UI feedback with safe rollback on API failure.`
- **Explanation:** Responsive UX pattern for list deletions.
