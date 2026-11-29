# DAILY QUIZ — Day 11: Tailwind CSS Utility-First Styling & Responsive Grids

## Part A: Questions
1. **[MCQ]** In Tailwind CSS's default spacing scale, how much padding does `p-6` apply?
   - A) `6px`  B) `1.5rem (24px)`  C) `6rem`  D) `12px`
2. **[True / False]** In Tailwind, `sm:grid-cols-2` applies *only* to small mobile screens (`< 640px`).
3. **[Identify the Error]** A developer writes `<div class="grid-cols-3 gap-6">...</div>`, but the children still stack vertically. Why?
4. **[MCQ]** Which utility combination centers a `max-w-5xl` container horizontally?
   - A) `max-w-5xl text-center`  B) `max-w-5xl mx-auto`  C) `max-w-5xl items-center`  D) `max-w-5xl p-auto`
5. **[Short Answer]** Why do we learn raw CSS3 (Box Model, Flexbox, Grid) before Tailwind CSS?

## Part B: Answer Key
1. **B (`1.5rem / 24px`)** — `6 × 0.25rem = 1.5rem`.
2. **False** — Tailwind is Mobile-First; unprefixed classes target mobile, while `sm:` activates at `>= 640px`.
3. Missing the **`grid`** class (`class="grid grid-cols-3 gap-6"`).
4. **B (`max-w-5xl mx-auto`)**
5. Tailwind classes map 1-to-1 to raw CSS properties; understanding CSS internals makes debugging layouts effortless.
