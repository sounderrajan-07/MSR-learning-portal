# Trainer Notes — Day 35: Styling React Apps with Tailwind CSS

**Schedule:** Month 2 • Week 6 • Day 35 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Configure Tailwind CSS in Vite + React, build responsive component variants dynamically with template strings/clsx patterns, and organize reusable UI primitives.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Map component variant props to static Tailwind class strings so Purge/JIT keeps every class.
- Never construct partial class names dynamically (e.g., bg-${color}-500); write full class names.
- Combine Tailwind responsive prefixes (sm:, md:, lg:) directly inside reusable JSX components.
- Extract repeated multi-utility patterns into small React components rather than @apply.

## Live Demo Code
### Program 1: Variant-Driven Badge Component
```jsx
const TONES = {
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-amber-100 text-amber-800',
};
export function StatusBadge({ tone = 'success', label }) {
  return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${TONES[tone]}`}>{label}</span>;
}
```
- **Expected Output:** `Renders emerald or amber pill badge with full Tailwind classes preserved.`
- **Explanation:** Uses a lookup map with complete class strings for Tailwind JIT compatibility.

### Program 2: Responsive Dashboard Grid Shell
```jsx
export function StatsGrid({ children }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{children}</div>;
}
```
- **Expected Output:** `1 col mobile, 2 cols tablet, 4 cols desktop grid.`
- **Explanation:** Reusable responsive layout wrapper.
