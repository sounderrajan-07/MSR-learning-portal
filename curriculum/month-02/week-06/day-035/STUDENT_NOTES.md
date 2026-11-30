# Day 35: Styling React Apps with Tailwind CSS

**Schedule:** Month 2 • Week 6 • Day 35 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Configure Tailwind CSS in Vite + React, build responsive component variants dynamically with template strings/clsx patterns, and organize reusable UI primitives.

## 2. Key Takeaways
- Map component variant props to static Tailwind class strings so Purge/JIT keeps every class.
- Never construct partial class names dynamically (e.g., bg-${color}-500); write full class names.
- Combine Tailwind responsive prefixes (sm:, md:, lg:) directly inside reusable JSX components.
- Extract repeated multi-utility patterns into small React components rather than @apply.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. React + Tailwind CSS
- **Setup:** Vite-இல் `@tailwindcss/vite` அல்லது `tailwind.config.js` சேர்த்து `index.css`-இல் import செய்தால் அனைத்து React components-இலும் Tailwind classes வேலை செய்யும்.
- **Dynamic Variant Classes:** Props-க்கு ஏற்ப styles மாற்ற object lookup (`const variants = { primary: 'bg-blue-600 text-white', ghost: 'bg-slate-100 text-slate-800' }`) பயன்படுத்துங்கள்.
