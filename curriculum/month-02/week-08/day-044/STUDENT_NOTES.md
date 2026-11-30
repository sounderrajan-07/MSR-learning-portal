# Day 44: Dynamic Routes, useParams, useNavigate & Nested Layouts

**Schedule:** Month 2 • Week 8 • Day 44 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build parameterized detail pages (/courses/:id), navigate programmatically after login/submit with useNavigate(), and share persistent Sidebars/Navbars via nested <Outlet /> layouts.

## 2. Key Takeaways
- Define dynamic segments with :paramName and read them via useParams().
- Use useNavigate() to redirect after async actions like login or form submission.
- Use nested <Route> wrappers with <Outlet /> to share Sidebar/Header shells across pages.
- Pass { replace: true } to navigate() on login redirects so Back does not return to login.

## 3. Hands-On Practice Programs
### Program 1: Reading Dynamic Route Parameter
```jsx
import { useParams, useNavigate } from 'react-router-dom';
export function LessonViewer() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  return <button onClick={() => navigate(`/courses/${courseId}`)}>Back to {lessonId}</button>;
}
```
- **Expected Output:** `Reads courseId and lessonId from URL and navigates back cleanly.`
- **Explanation:** Combines useParams and useNavigate.

### Program 2: Shared Dashboard Shell with Outlet
```jsx
import { Outlet } from 'react-router-dom';
export function StudentLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64">Sidebar</aside>
      <main className="flex-1 p-6"><Outlet /></main>
    </div>
  );
}
```
- **Expected Output:** `Renders child route inside <main> while keeping Sidebar mounted.`
- **Explanation:** Prevents re-mounting navigation shells on route changes.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Dynamic Routes & Nested Layouts
- **Dynamic Params:** `<Route path="/courses/:courseId" element={<CourseDetail />} />` -> `const { courseId } = useParams();`.
- **Programmatic Navigation:** Form submit ஆன பிறகு `const navigate = useNavigate(); navigate('/dashboard');`.
- **Nested Layouts (`<Outlet />`):** Sidebar மற்றும் Topbar மாறாமல், நடுவில் உள்ள page content மட்டும் மாற `<Outlet />` பயன்படுகிறது.
