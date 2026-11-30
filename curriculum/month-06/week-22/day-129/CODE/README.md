# Day 129 Code Demos — Role Dashboards, Analytics & Search/Filter UI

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
