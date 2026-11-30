# Teaching Script — Day 128: Building Primary User Workflows & Forms

## Opening Hook (5 min)
"Today on Day 128, we master **Building Primary User Workflows & Forms** — Build the core interactive Capstone pages: Create/Edit forms with React Hook Form + Zod, optimistic/loading button states, confirmation modals, and live list updates."

## Concept Walkthrough
- Reuse one FormModal component for both Create and Edit modes using RHF reset().
- Disable submit buttons while mutations are in flight to prevent duplicate records.
- Show confirmation prompts before destructive Delete actions.
- Update local list state or refetch cleanly after successful mutations.

## Live Coding Walkthrough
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
