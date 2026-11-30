# Day 109: SSR, SSG & CSR Concepts + Next.js App Router Setup

**Schedule:** Month 5 • Week 19 • Day 109 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Compare Client-Side Rendering (CSR), Server-Side Rendering (SSR), and Static Site Generation (SSG) for SEO and performance, and scaffold a Next.js App Router project.

## 2. Key Takeaways
- CSR renders in the browser (great for interactive dashboards); SSR/SSG pre-render HTML on the server for SEO and fast FCP.
- SSG generates static HTML at build time; SSR renders fresh HTML per request.
- Next.js App Router uses the app/ directory with page.tsx and layout.tsx conventions.
- Every folder inside app/ with a page.tsx automatically becomes a public route.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. CSR vs SSR vs SSG + Next.js App Router
- **CSR (Vite React):** Browser empty HTML வாங்கி JS download ஆன பின் render செய்யும் (Dashboards-க்குச் சிறந்தது).
- **SSR (Server-Side Rendering):** ஒவ்வொரு request-க்கும் Server HTML தயாரித்து அனுப்பும் (Dynamic SEO pages).
- **SSG (Static Site Generation):** Build time-லேயே HTML தயாராகும் (Blogs, Landing pages — அதிவேகம்!).
- **Next.js App Router:** `app/page.tsx`, `app/layout.tsx`.
