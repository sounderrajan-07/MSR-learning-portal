# Trainer Notes — Day 43: Client-Side Routing with React Router (BrowserRouter, Routes)

**Schedule:** Month 2 • Week 8 • Day 43 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build multi-page SPA navigation without full browser reloads using BrowserRouter, Routes, Route, Link, NavLink, and a 404 fallback route.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Wrap the root app in <BrowserRouter> to enable client-side History API routing.
- Use <Link> and <NavLink> instead of <a> for internal SPA routes.
- Use <Route path="*" element={<NotFound />} /> as the catch-all 404 route.
- Configure SPA rewrites on Vercel/Nginx so direct URL refreshes serve index.html.

## Live Demo Code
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
