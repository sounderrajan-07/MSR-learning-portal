# Quiz — Day 112: Route Handlers (API Routes) & Server Actions

**Q1.** Which file name defines an API endpoint in Next.js App Router?
   A) api.ts
   B) route.ts
   C) page.tsx
   D) endpoint.js

**Q2.** Do Server Actions ("use server") still need auth and Zod validation?
   A) No, they are hidden
   B) Yes, they can be invoked externally like any POST endpoint
   C) Only in dev
   D) Only for GET

**Q3.** Which function refreshes Server Component cache after a Server Action mutates DB?
   A) window.reload()
   B) revalidatePath()
   C) setState()
   D) useEffect()

**Q4.** Which HTTP method name is exported from route.ts to handle GET requests?
   A) onGet
   B) GET
   C) handleGet
   D) default

**Q5.** What argument does a form action Server Action receive automatically?
   A) FormData
   B) HTMLFormElement
   C) JSON string
   D) Cookie jar

---
## Answer Key
- **Q1:** B (route.ts)
- **Q2:** B (Yes, they can be invoked externally like any POST endpoint)
- **Q3:** B (revalidatePath())
- **Q4:** B (GET)
- **Q5:** A (FormData)
