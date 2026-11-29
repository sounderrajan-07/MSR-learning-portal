# SLIDES — Day 11: Tailwind CSS Utility-First Styling & Responsive Grids
**Deck Metadata:** 20 Slides | Duration: 2.5–3 Hours

---
## Slide 1: Title Slide
- **Title:** Tailwind CSS Utility-First Styling & Responsive Grids
- **Subtitle:** Month 1 • Week 2 • Day 11 | Full Stack MERN Training

---
## Slide 2: Today's Learning Objectives
- Explain Utility-First CSS vs traditional external stylesheets
- Map CSS Box Model, Flex & Grid directly to Tailwind utilities
- Build mobile-first responsive grids (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
- Apply `hover:`, `focus:`, and `transition-colors`

---
## Slide 3–7: Agenda, Revision, Intro, Why & LEGO Analogy
- Raw CSS = mixing custom paint | **Tailwind CSS = Pre-labeled LEGO blocks** (`p-6`, `rounded-xl`, `bg-blue-700`)

---
## Slide 8–11: Spacing Scale, Flexbox, Grid & Responsive Prefixes
```html
<div class="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
  <article class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">...</article>
</div>
```
- `1 unit = 0.25rem (4px)` | Unprefixed = Mobile | `md:` = `768px+` | `lg:` = `1024px+`

---
## Slide 12–14: Live Demos 1, 2 & 3
- Demo 1: Tailwind Card | Demo 2: Responsive 3-Col Grid | Demo 3: Hero + Navbar

---
## Slide 15–16: Common Mistakes & Best Practices
- Never forget `grid` before `grid-cols-3` | `sm:` is NOT "mobile only" (it's `>= 640px`!)

---
## Slide 17–20: Practice, Challenge, Quiz & Day 12 Preview
- **Tomorrow (Day 12):** *Mini Project Lab (`P01`): Complete Personal HTML & CSS/Tailwind Portfolio!*
