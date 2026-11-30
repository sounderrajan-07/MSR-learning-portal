# Day 131 Code Demos — Mobile Responsiveness, Accessibility & Loading States

### Program 1: Accessible Icon Button & Skeleton Card
```jsx
export function CardSkeleton() {
  return <div className="h-32 rounded-xl bg-slate-200 animate-pulse" aria-hidden="true" />;
}
// <button aria-label="Close dialog" onClick={onClose}><XIcon /></button>
```
- **Expected Output:** `Smooth pulse skeleton + screen-reader accessible icon button.`
- **Explanation:** Combines visual polish with WCAG accessibility.

### Program 2: Responsive Table Wrapper
```jsx
<div className="w-full overflow-x-auto rounded-xl border"><table className="min-w-full">...</table></div>
```
- **Expected Output:** `Prevents wide admin tables from breaking mobile 375px viewport width.`
- **Explanation:** Clean horizontal scroll containment for data tables.
