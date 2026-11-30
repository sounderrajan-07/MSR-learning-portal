# Trainer Notes — Day 128: Building Primary User Workflows & Forms

**Schedule:** Month 6 • Week 22 • Day 128 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build the core interactive Capstone pages: Create/Edit forms with React Hook Form + Zod, optimistic/loading button states, confirmation modals, and live list updates.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Reuse one FormModal component for both Create and Edit modes using RHF reset().
- Disable submit buttons while mutations are in flight to prevent duplicate records.
- Show confirmation prompts before destructive Delete actions.
- Update local list state or refetch cleanly after successful mutations.

## Live Demo Code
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
