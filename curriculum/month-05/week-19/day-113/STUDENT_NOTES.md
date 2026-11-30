# Day 113: SEO, Metadata API, Image Optimization & Middleware

**Schedule:** Month 5 • Week 19 • Day 113 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Optimize Next.js apps for search engines and Core Web Vitals using static/dynamic generateMetadata(), next/image, next/font, and edge middleware.ts.

## 2. Key Takeaways
- Use static metadata or async generateMetadata() for dynamic per-page SEO title/OpenGraph tags.
- Use <Image /> from next/image to auto-optimize WebP/AVIF sizes and prevent layout shift.
- Use next/font to self-host Google Fonts with zero layout shift.
- middleware.ts runs before matched requests for lightweight redirects or header checks.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Next.js SEO, `next/image` & Middleware
- **Metadata API:** `export const metadata = { title: '...', description: '...' }` அல்லது dynamic pages-க்கு `generateMetadata()`.
- **`next/image`:** Images-ஐத் தானாக WebP/AVIF format-க்கு மாற்றி lazy-load & CLS prevention செய்யும்!
- **`middleware.ts`:** Page render ஆவதற்கு முன்பே auth cookie check / redirect செய்ய உதவும்.
