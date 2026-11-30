# Day 129: Role Dashboards, Analytics & Search/Filter UI

**Schedule:** Month 6 • Week 22 • Day 129 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build role-specific dashboards (Student/User vs Admin) with KPI summary cards, data visualizations/progress bars, debounced search, multi-filter controls, and pagination UI.

## 2. Key Takeaways
- Tailor dashboard KPIs and actions to each user role (Student vs Admin).
- Use debounced search and URLSearchParams for smooth, shareable filtering.
- Display clear Loading skeletons while analytics data loads.
- Build accessible Prev/Next pagination controls showing current page and totalPages.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Role Dashboards, Analytics & Search UI
- **KPI Cards:** Total Count, Completion %, Active Streak, Revenue/Growth metrics.
- **Search & Pagination:** `useDebounce` search + Category filter + Previous/Next pagination synced with URL.
