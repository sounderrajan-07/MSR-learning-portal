# Teaching Script — Day 109: SSR, SSG & CSR Concepts + Next.js App Router Setup

## Opening Hook (5 min)
"Today on Day 109, we master **SSR, SSG & CSR Concepts + Next.js App Router Setup** — Compare Client-Side Rendering (CSR), Server-Side Rendering (SSR), and Static Site Generation (SSG) for SEO and performance, and scaffold a Next.js App Router project."

## Concept Walkthrough
- CSR renders in the browser (great for interactive dashboards); SSR/SSG pre-render HTML on the server for SEO and fast FCP.
- SSG generates static HTML at build time; SSR renders fresh HTML per request.
- Next.js App Router uses the app/ directory with page.tsx and layout.tsx conventions.
- Every folder inside app/ with a page.tsx automatically becomes a public route.

## Live Coding Walkthrough
### Program 1: Next.js App Router Home Page (app/page.tsx)
```tsx
export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">MSR Next.js App Router</h1>
    </main>
  );
}
```
- **Expected Output:** `Server-rendered home page at route "/".`
- **Explanation:** Default Server Component in Next.js App Router.

### Program 2: Rendering Strategy Decision Table
```javascript
const strategies = { marketingBlog: 'SSG', liveStockTicker: 'SSR', privateAdminDashboard: 'CSR' };
console.log(strategies);
```
- **Expected Output:** `{ marketingBlog: 'SSG', liveStockTicker: 'SSR', privateAdminDashboard: 'CSR' }`
- **Explanation:** Matches rendering mode to SEO and freshness requirements.
