# Day 113 Code Demos — SEO, Metadata API, Image Optimization & Middleware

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
