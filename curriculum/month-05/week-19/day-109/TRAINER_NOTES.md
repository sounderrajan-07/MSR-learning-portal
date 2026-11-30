# Trainer Notes — Day 109: SSR, SSG & CSR Concepts + Next.js App Router Setup

**Schedule:** Month 5 • Week 19 • Day 109 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Compare Client-Side Rendering (CSR), Server-Side Rendering (SSR), and Static Site Generation (SSG) for SEO and performance, and scaffold a Next.js App Router project.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- CSR renders in the browser (great for interactive dashboards); SSR/SSG pre-render HTML on the server for SEO and fast FCP.
- SSG generates static HTML at build time; SSR renders fresh HTML per request.
- Next.js App Router uses the app/ directory with page.tsx and layout.tsx conventions.
- Every folder inside app/ with a page.tsx automatically becomes a public route.

## Live Demo Code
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
