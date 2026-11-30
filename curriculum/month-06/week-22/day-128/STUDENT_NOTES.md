# Day 128: Building Primary User Workflows & Forms

**Schedule:** Month 6 • Week 22 • Day 128 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build the core interactive Capstone pages: Create/Edit forms with React Hook Form + Zod, optimistic/loading button states, confirmation modals, and live list updates.

## 2. Key Takeaways
- Reuse one FormModal component for both Create and Edit modes using RHF reset().
- Disable submit buttons while mutations are in flight to prevent duplicate records.
- Show confirmation prompts before destructive Delete actions.
- Update local list state or refetch cleanly after successful mutations.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Primary User Workflows & Forms
- **Form UX:** Loading spinner on submit, inline Zod validation errors, pre-filled Edit modal (`reset(existingItem)`), மற்றும் Delete confirmation dialog.
