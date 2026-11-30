# Trainer Notes — Day 114: Mini Project Lab: Next.js Full-Stack App

**Schedule:** Month 5 • Week 19 • Day 114 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P18: a full-stack Next.js App Router application (DevBlog / Course Showcase) combining Server Components, dynamic [slug] SEO metadata, Route Handlers / Server Actions, and Tailwind CSS.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Combine Server Components for fast SEO rendering with small Client Components for interactivity.
- Add loading.tsx and error.tsx for resilient user experience.
- Verify production build with npm run build (next build) to catch static/dynamic issues.
- Deploy seamlessly to Vercel with zero extra config.

## Live Demo Code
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
