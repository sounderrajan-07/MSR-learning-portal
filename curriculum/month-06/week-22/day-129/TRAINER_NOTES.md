# Trainer Notes — Day 129: Role Dashboards, Analytics & Search/Filter UI

**Schedule:** Month 6 • Week 22 • Day 129 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build role-specific dashboards (Student/User vs Admin) with KPI summary cards, data visualizations/progress bars, debounced search, multi-filter controls, and pagination UI.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Tailor dashboard KPIs and actions to each user role (Student vs Admin).
- Use debounced search and URLSearchParams for smooth, shareable filtering.
- Display clear Loading skeletons while analytics data loads.
- Build accessible Prev/Next pagination controls showing current page and totalPages.

## Live Demo Code
### Program 1: Accessible Pagination Bar Component
```jsx
export function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center gap-3">
      <button disabled={page <= 1} onClick={() => onPage(page - 1)}>Prev</button>
      <span>Page {page} of {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onPage(page + 1)}>Next</button>
    </div>
  );
}
```
- **Expected Output:** `Renders Prev/Next controls with boundary disabled states.`
- **Explanation:** Clean reusable paginator for dashboards and catalogs.

### Program 2: Progress Percentage Bar
```jsx
export function ProgressBar({ pct }) {
  const clamped = Math.min(100, Math.max(0, pct));
  return <div className="w-full bg-slate-200 rounded-full h-2.5"><div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${clamped}%` }} /></div>;
}
```
- **Expected Output:** `Clamped 0-100% visual progress bar.`
- **Explanation:** Prevents CSS overflow if percentage exceeds 100.
