# Teaching Script — Day 131: Mobile Responsiveness, Accessibility & Loading States

## Opening Hook (5 min)
"Today on Day 131, we master **Mobile Responsiveness, Accessibility & Loading States** — Polish Capstone UI quality: verify 375px mobile layouts, semantic landmarks, keyboard focus rings, ARIA labels for icon buttons, and skeleton loading states."

## Concept Walkthrough
- Add aria-label to all icon-only buttons (menu toggle, close modal, delete icon).
- Wrap wide tables in overflow-x-auto or convert to card layout on mobile.
- Use animated skeleton placeholders instead of jarring layout jumps during fetches.
- Test full keyboard navigation using Tab, Shift+Tab, Enter, and Escape.

## Live Coding Walkthrough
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
