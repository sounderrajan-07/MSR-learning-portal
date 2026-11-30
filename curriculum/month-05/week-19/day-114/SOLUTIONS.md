# Solutions — Day 114: Mini Project Lab: Next.js Full-Stack App

### Program 1: Production Build Verification Script
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```
- **Expected Output:** `Standard Next.js dev, build, and production start scripts.`
- **Explanation:** next build verifies all routes, metadata, and TypeScript types.

### Program 2: Revalidating List After Mutation
```typescript
// await db.post.create({ data }); revalidatePath('/posts');
```
- **Expected Output:** `Updates cached /posts page immediately after creation.`
- **Explanation:** Keeps Next.js App Router cache fresh.
