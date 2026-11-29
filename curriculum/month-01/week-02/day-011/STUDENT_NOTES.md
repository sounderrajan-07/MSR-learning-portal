# STUDENT NOTES — Day 11: Tailwind CSS Utility-First Styling & Responsive Grids

- **Month / Week / Day:** Month 1 | Week 2 | Day 11
- **Topic:** Tailwind CSS Utility Classes, Spacing Scale, Responsive Breakpoints (`md:`, `lg:`), `hover:` & `focus:`
- **Difficulty:** Beginner
- **Prerequisites:** Days 7–10

---

## 1. CSS-to-Tailwind Quick Mapping
| Raw CSS | Tailwind Class |
|---|---|
| `max-width: 64rem; margin: 0 auto; padding: 1.5rem;` | `max-w-5xl mx-auto p-6` |
| `display: flex; justify-content: space-between; align-items: center;` | `flex justify-between items-center` |
| `display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;` | `grid grid-cols-1 md:grid-cols-3 gap-6` |
| `background: #1d4ed8; color: #fff; border-radius: 0.75rem;` | `bg-blue-700 text-white rounded-xl` |

## 2. Official Resources
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
