# Day 36: Hands-On React UI Lab: Component Library & Dashboard Card

**Schedule:** Month 2 • Week 6 • Day 36 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build a cohesive mini UI kit in React (Navbar, StatCard, CourseCard, ModalShell, EmptyState) using props, children, conditional rendering, and Tailwind CSS.

## 2. Key Takeaways
- Design clean, predictable component prop APIs before writing JSX.
- Compose complex Dashboard Cards from smaller Badge, Icon, and Card primitives.
- Include an EmptyState component so lists look polished even with zero items.
- Keep presentational UI components stateless and easy to preview.

## 3. Hands-On Practice Programs
### Program 1: Metric DashboardCard Component
```jsx
export function DashboardCard({ title, value, delta }) {
  return (
    <div className="p-5 rounded-2xl border border-slate-200 bg-white shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {delta && <span className="text-xs text-emerald-600">{delta}</span>}
    </div>
  );
}
```
- **Expected Output:** `Renders a clean KPI card with optional delta indicator.`
- **Explanation:** Combines props, conditional rendering, and Tailwind styling.

### Program 2: Reusable EmptyState Component
```jsx
export function EmptyState({ title = 'Nothing here yet', action }) {
  return (
    <div className="text-center py-12 border border-dashed rounded-xl">
      <p className="text-slate-600 font-medium">{title}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
```
- **Expected Output:** `Dashed empty-state box with optional CTA slot.`
- **Explanation:** Passes JSX as an action prop for flexible call-to-action buttons.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. React UI Lab: Mini Component Library
- **Component Architecture:** `components/ui/` folder-க்குள் `Button.jsx`, `Card.jsx`, `Badge.jsx` மற்றும் `DashboardCard.jsx` உருவாக்குதல்.
- **Props API Design:** ஒவ்வொரு component-க்கும் தெளிவான props (`title`, `value`, `icon`, `trend`) கொடுத்து reuse செய்யலாம்.
