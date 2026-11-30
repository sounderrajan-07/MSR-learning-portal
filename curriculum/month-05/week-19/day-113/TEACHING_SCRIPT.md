# Teaching Script — Day 113: SEO, Metadata API, Image Optimization & Middleware

## Opening Hook (5 min)
"Today on Day 113, we master **SEO, Metadata API, Image Optimization & Middleware** — Optimize Next.js apps for search engines and Core Web Vitals using static/dynamic generateMetadata(), next/image, next/font, and edge middleware.ts."

## Concept Walkthrough
- Use static metadata or async generateMetadata() for dynamic per-page SEO title/OpenGraph tags.
- Use <Image /> from next/image to auto-optimize WebP/AVIF sizes and prevent layout shift.
- Use next/font to self-host Google Fonts with zero layout shift.
- middleware.ts runs before matched requests for lightweight redirects or header checks.

## Live Coding Walkthrough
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
