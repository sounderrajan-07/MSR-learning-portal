# Teaching Script — Day 111: Server Components vs Client Components ('use client')

## Opening Hook (5 min)
"Today on Day 111, we master **Server Components vs Client Components ('use client')** — Understand React Server Components (RSC) in Next.js: zero client JS bundle overhead, direct DB/secret access on the server, and when to opt into Client Components with "use client"."

## Concept Walkthrough
- App Router components are Server Components by default, shipping zero JS for non-interactive UI.
- Add "use client" only to interactive leaf components needing useState, useEffect, or onClick.
- Server Components can directly await DB queries and read server-only env secrets.
- Never import server-only secrets into "use client" components.

## Live Coding Walkthrough
### Program 1: Interactive Client Counter Leaf
```tsx
'use client';
import { useState } from 'react';
export function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(l => l + 1)}>Likes: {likes}</button>;
}
```
- **Expected Output:** `Interactive button isolated as a small Client Component.`
- **Explanation:** Keeps parent Server Components free of client JS.

### Program 2: Server Component Passing Data to Client Leaf
```tsx
// Server Component fetches courses and passes serializable props down to <CourseFilterClient courses={courses} />
```
- **Expected Output:** `Combines fast server data fetching with interactive client filtering.`
- **Explanation:** Recommended RSC composition boundary.
