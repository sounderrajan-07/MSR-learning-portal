# Trainer Notes — Day 113: SEO, Metadata API, Image Optimization & Middleware

**Schedule:** Month 5 • Week 19 • Day 113 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Optimize Next.js apps for search engines and Core Web Vitals using static/dynamic generateMetadata(), next/image, next/font, and edge middleware.ts.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Use static metadata or async generateMetadata() for dynamic per-page SEO title/OpenGraph tags.
- Use <Image /> from next/image to auto-optimize WebP/AVIF sizes and prevent layout shift.
- Use next/font to self-host Google Fonts with zero layout shift.
- middleware.ts runs before matched requests for lightweight redirects or header checks.

## Live Demo Code
### Program 1: Dynamic SEO Metadata Function
```typescript
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${slug} | MSR Portal`, description: `Learn ${slug} step by step.` };
}
```
- **Expected Output:** `Generates unique <title> and <meta description> per dynamic route.`
- **Explanation:** Improves Google indexing and social share previews.

### Program 2: Next.js Middleware Matcher
```typescript
export const config = { matcher: ['/student/:path*', '/admin/:path*'] };
```
- **Expected Output:** `Runs edge middleware only on protected dashboard routes.`
- **Explanation:** Avoids running auth checks on static assets.
