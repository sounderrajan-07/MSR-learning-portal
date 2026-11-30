# Trainer Notes — Day 111: Server Components vs Client Components ('use client')

**Schedule:** Month 5 • Week 19 • Day 111 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Understand React Server Components (RSC) in Next.js: zero client JS bundle overhead, direct DB/secret access on the server, and when to opt into Client Components with "use client".
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- App Router components are Server Components by default, shipping zero JS for non-interactive UI.
- Add "use client" only to interactive leaf components needing useState, useEffect, or onClick.
- Server Components can directly await DB queries and read server-only env secrets.
- Never import server-only secrets into "use client" components.

## Live Demo Code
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
