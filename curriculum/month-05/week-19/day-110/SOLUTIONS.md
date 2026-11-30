# Solutions — Day 110: File-Based Routing, Layouts, Loading & Error Boundaries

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
