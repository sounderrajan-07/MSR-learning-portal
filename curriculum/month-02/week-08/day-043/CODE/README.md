# Day 43 Code Demos — Client-Side Routing with React Router (BrowserRouter, Routes)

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
