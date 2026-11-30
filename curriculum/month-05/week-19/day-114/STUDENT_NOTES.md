# Day 114: Mini Project Lab: Next.js Full-Stack App

**Schedule:** Month 5 • Week 19 • Day 114 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P18: a full-stack Next.js App Router application (DevBlog / Course Showcase) combining Server Components, dynamic [slug] SEO metadata, Route Handlers / Server Actions, and Tailwind CSS.

## 2. Key Takeaways
- Combine Server Components for fast SEO rendering with small Client Components for interactivity.
- Add loading.tsx and error.tsx for resilient user experience.
- Verify production build with npm run build (next build) to catch static/dynamic issues.
- Deploy seamlessly to Vercel with zero extra config.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P18): Next.js Full-Stack App
- **Features:** SSG/SSR Home & `[slug]` detail pages with `generateMetadata`, `loading.tsx` skeletons, Server Action form + Zod validation, and `next/image`.
