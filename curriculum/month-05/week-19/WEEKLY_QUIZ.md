# Week 19 Assessment Quiz (Days 109–114)

**Q1. (Day 109)** Which rendering strategy pre-builds HTML at deploy/build time for maximum speed & SEO?
   A) CSR
   B) SSG
   C) Polling
   D) WebSockets

**Q2. (Day 109)** Which rendering strategy is standard for a Vite-only React SPA?
   A) SSR
   B) SSG
   C) CSR (Client-Side Rendering)
   D) ISR

**Q3. (Day 109)** In Next.js App Router, which filename makes a folder’s route publicly accessible?
   A) index.html
   B) page.tsx
   C) route.css
   D) component.js

**Q4. (Day 110)** Which special file creates an automatic Suspense loading UI for a Next.js route?
   A) spinner.tsx
   B) loading.tsx
   C) wait.tsx
   D) skeleton.css

**Q5. (Day 110)** Which directive is required at the top of error.tsx in Next.js App Router?
   A) 'use server'
   B) 'use client'
   C) 'use strict'
   D) 'use cache'

**Q6. (Day 110)** How do you create a dynamic route for /blog/:slug in App Router?
   A) app/blog/:slug/page.tsx
   B) app/blog/[slug]/page.tsx
   C) app/blog/{slug}/page.tsx
   D) app/blog/*

**Q7. (Day 111)** What is the default component type in Next.js App Router?
   A) Client Component
   B) Server Component
   C) Web Worker
   D) Static HTML only

**Q8. (Day 111)** When MUST you add "use client" at the top of a file?
   A) When fetching data on the server
   B) When using useState, useEffect, or onClick handlers
   C) When rendering plain HTML
   D) When reading process.env.DATABASE_URL

**Q9. (Day 111)** What is a key performance benefit of Server Components?
   A) Their component code is not included in the browser JS bundle
   B) They disable CSS
   C) They skip HTML
   D) They run in localStorage

**Q10. (Day 112)** Which file name defines an API endpoint in Next.js App Router?
   A) api.ts
   B) route.ts
   C) page.tsx
   D) endpoint.js

**Q11. (Day 112)** Do Server Actions ("use server") still need auth and Zod validation?
   A) No, they are hidden
   B) Yes, they can be invoked externally like any POST endpoint
   C) Only in dev
   D) Only for GET

**Q12. (Day 112)** Which function refreshes Server Component cache after a Server Action mutates DB?
   A) window.reload()
   B) revalidatePath()
   C) setState()
   D) useEffect()

**Q13. (Day 113)** Which Next.js function generates dynamic <title> and <meta> tags per URL?
   A) useHead()
   B) generateMetadata()
   C) setSEO()
   D) metaProps()

**Q14. (Day 113)** What problem does next/image solve automatically?
   A) Database joins
   B) Responsive sizing, WebP/AVIF conversion, and CLS prevention
   C) JWT signing
   D) Routing

**Q15. (Day 113)** Where must middleware.ts be placed in a Next.js project?
   A) Inside app/api/
   B) At project root (or src/ root)
   C) Inside public/
   D) Inside components/

**Q16. (Day 114)** Which command verifies Next.js SSR/SSG routes and TypeScript before deploy?
   A) next dev
   B) next build
   C) next clean
   D) next lint-only

**Q17. (Day 114)** Why isolate interactive search/like buttons into Client Components?
   A) Keeps initial JS bundle tiny while preserving interactivity
   B) Required by CSS
   C) Disables SSR
   D) Avoids HTML

**Q18. (Day 114)** What gives each blog post page a unique browser title for Google?
   A) generateMetadata()
   B) loading.tsx
   C) error.tsx
   D) useRef()

