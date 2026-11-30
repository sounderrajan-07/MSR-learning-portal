# Quiz — Day 114: Mini Project Lab: Next.js Full-Stack App

**Q1.** Which command verifies Next.js SSR/SSG routes and TypeScript before deploy?
   A) next dev
   B) next build
   C) next clean
   D) next lint-only

**Q2.** Why isolate interactive search/like buttons into Client Components?
   A) Keeps initial JS bundle tiny while preserving interactivity
   B) Required by CSS
   C) Disables SSR
   D) Avoids HTML

**Q3.** What gives each blog post page a unique browser title for Google?
   A) generateMetadata()
   B) loading.tsx
   C) error.tsx
   D) useRef()

**Q4.** What does revalidatePath("/posts") do?
   A) Purges cached data for /posts so fresh DB rows render
   B) Deletes /posts
   C) Restarts Node
   D) Clears cookies

**Q5.** Where do Next.js API Route Handlers live?
   A) app/api/**/route.ts
   B) public/api/
   C) styles/api.css
   D) components/route.tsx

---
## Answer Key
- **Q1:** B (next build)
- **Q2:** A (Keeps initial JS bundle tiny while preserving interactivity)
- **Q3:** A (generateMetadata())
- **Q4:** A (Purges cached data for /posts so fresh DB rows render)
- **Q5:** A (app/api/**/route.ts)
