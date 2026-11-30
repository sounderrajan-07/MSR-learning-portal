# Day 43: Client-Side Routing with React Router (BrowserRouter, Routes)

**Schedule:** Month 2 • Week 8 • Day 43 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build multi-page SPA navigation without full browser reloads using BrowserRouter, Routes, Route, Link, NavLink, and a 404 fallback route.

## 2. Key Takeaways
- Wrap the root app in <BrowserRouter> to enable client-side History API routing.
- Use <Link> and <NavLink> instead of <a> for internal SPA routes.
- Use <Route path="*" element={<NotFound />} /> as the catch-all 404 route.
- Configure SPA rewrites on Vercel/Nginx so direct URL refreshes serve index.html.

## 3. Hands-On Practice Programs
### Program 1: Basic Routes & 404 Fallback
```jsx
import { Routes, Route } from 'react-router-dom';
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
```
- **Expected Output:** `Maps /, /courses, and fallback * routes cleanly.`
- **Explanation:** Declarative route matching in React Router v6/v7.

### Program 2: Active NavLink Highlighting
```jsx
<NavLink to="/courses" className={({ isActive }) => isActive ? 'text-blue-600 font-bold' : 'text-slate-600'}>
  Courses
</NavLink>
```
- **Expected Output:** `Highlights active navigation link automatically.`
- **Explanation:** Uses NavLink render-prop className.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. React Router Basics
- **SPA Navigation:** `<a href="/about">` page-ஐ reload செய்யும்; ஆனால் React Router-இன் **`<Link to="/about">`** reload இல்லாமல் உடனடியாகப் பக்கத்தை மாற்றும்.
- **`NavLink`:** Active route-க்குத் தானாகவே active styling கொடுக்க `({ isActive }) => ...` பயன்படுகிறது.
- **404 Fallback:** `<Route path="*" element={<NotFound />} />`.
