# Teaching Script — Day 110: File-Based Routing, Layouts, Loading & Error Boundaries

## Opening Hook (5 min)
"Today on Day 110, we master **File-Based Routing, Layouts, Loading & Error Boundaries** — Master Next.js App Router special files: nested layout.tsx, dynamic [id]/page.tsx, loading.tsx (React Suspense streaming), error.tsx, and not-found.tsx."

## Concept Walkthrough
- Dynamic segments use bracket folders like app/courses/[slug]/page.tsx.
- loading.tsx wraps page.tsx in React Suspense automatically for instant streaming skeletons.
- error.tsx must be a Client Component ("use client") and receives { error, reset }.
- Use next/link <Link> for client-side prefetched navigation between Next.js pages.

## Live Coding Walkthrough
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
