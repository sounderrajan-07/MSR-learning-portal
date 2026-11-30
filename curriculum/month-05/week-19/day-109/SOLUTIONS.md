# Solutions — Day 109: SSR, SSG & CSR Concepts + Next.js App Router Setup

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
