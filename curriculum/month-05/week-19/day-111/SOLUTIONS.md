# Solutions — Day 111: Server Components vs Client Components ('use client')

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
