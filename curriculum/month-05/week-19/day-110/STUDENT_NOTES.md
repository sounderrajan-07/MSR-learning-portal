# Day 110: File-Based Routing, Layouts, Loading & Error Boundaries

**Schedule:** Month 5 • Week 19 • Day 110 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Master Next.js App Router special files: nested layout.tsx, dynamic [id]/page.tsx, loading.tsx (React Suspense streaming), error.tsx, and not-found.tsx.

## 2. Key Takeaways
- Dynamic segments use bracket folders like app/courses/[slug]/page.tsx.
- loading.tsx wraps page.tsx in React Suspense automatically for instant streaming skeletons.
- error.tsx must be a Client Component ("use client") and receives { error, reset }.
- Use next/link <Link> for client-side prefetched navigation between Next.js pages.

## 3. Hands-On Practice Programs
### Program 1: Dynamic Course Route (app/courses/[slug]/page.tsx)
```tsx
export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <h1>Course: {slug}</h1>;
}
```
- **Expected Output:** `Renders dynamic course slug from URL.`
- **Explanation:** Next.js 15+ async params convention in Server Components.

### Program 2: Route Error Boundary (error.tsx)
```tsx
'use client';
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return <button onClick={reset}>Retry ({error.message})</button>;
}
```
- **Expected Output:** `Recovers failed route segments without crashing the entire app.`
- **Explanation:** Route-scoped Error Boundary with reset().

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Next.js File-Based Routing & Special Files
- **Special Files inside `app/`:**
  - `layout.tsx` — Persistent shared shell
  - `page.tsx` — Route UI
  - `loading.tsx` — Automatic Suspense loading skeleton!
  - `error.tsx` — Route-level Error Boundary (`'use client'` அவசியம்)
  - `[slug]/page.tsx` — Dynamic route parameter.
