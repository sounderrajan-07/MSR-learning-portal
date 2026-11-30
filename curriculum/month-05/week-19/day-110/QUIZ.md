# Quiz — Day 110: File-Based Routing, Layouts, Loading & Error Boundaries

**Q1.** Which special file creates an automatic Suspense loading UI for a Next.js route?
   A) spinner.tsx
   B) loading.tsx
   C) wait.tsx
   D) skeleton.css

**Q2.** Which directive is required at the top of error.tsx in Next.js App Router?
   A) 'use server'
   B) 'use client'
   C) 'use strict'
   D) 'use cache'

**Q3.** How do you create a dynamic route for /blog/:slug in App Router?
   A) app/blog/:slug/page.tsx
   B) app/blog/[slug]/page.tsx
   C) app/blog/{slug}/page.tsx
   D) app/blog/*

**Q4.** What happens to layout.tsx when navigating between sibling child routes?
   A) Remounts completely
   B) Stays mounted and preserves state
   C) Deletes CSS
   D) Reloads page

**Q5.** Which file handles 404s triggered by calling notFound()?
   A) 404.css
   B) not-found.tsx
   C) missing.ts
   D) error.json

---
## Answer Key
- **Q1:** B (loading.tsx)
- **Q2:** B ('use client')
- **Q3:** B (app/blog/[slug]/page.tsx)
- **Q4:** B (Stays mounted and preserves state)
- **Q5:** B (not-found.tsx)
