# Quiz — Day 111: Server Components vs Client Components ('use client')

**Q1.** What is the default component type in Next.js App Router?
   A) Client Component
   B) Server Component
   C) Web Worker
   D) Static HTML only

**Q2.** When MUST you add "use client" at the top of a file?
   A) When fetching data on the server
   B) When using useState, useEffect, or onClick handlers
   C) When rendering plain HTML
   D) When reading process.env.DATABASE_URL

**Q3.** What is a key performance benefit of Server Components?
   A) Their component code is not included in the browser JS bundle
   B) They disable CSS
   C) They skip HTML
   D) They run in localStorage

**Q4.** Can a Server Component pass non-serializable functions directly as props to a Client Component?
   A) Yes always
   B) No (except Server Actions); props must be serializable
   C) Only arrays
   D) Only booleans

**Q5.** Where should "use client" boundaries be placed?
   A) At root layout.tsx always
   B) As deep/narrowly on interactive leaf components as possible
   C) In package.json
   D) In CSS

---
## Answer Key
- **Q1:** B (Server Component)
- **Q2:** B (When using useState, useEffect, or onClick handlers)
- **Q3:** A (Their component code is not included in the browser JS bundle)
- **Q4:** B (No (except Server Actions); props must be serializable)
- **Q5:** B (As deep/narrowly on interactive leaf components as possible)
