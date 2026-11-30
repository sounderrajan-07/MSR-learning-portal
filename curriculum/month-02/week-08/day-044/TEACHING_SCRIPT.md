# Teaching Script — Day 44: Dynamic Routes, useParams, useNavigate & Nested Layouts

## Opening Hook (5 min)
"Today on Day 44, we master **Dynamic Routes, useParams, useNavigate & Nested Layouts** — Build parameterized detail pages (/courses/:id), navigate programmatically after login/submit with useNavigate(), and share persistent Sidebars/Navbars via nested <Outlet /> layouts."

## Concept Walkthrough
- Define dynamic segments with :paramName and read them via useParams().
- Use useNavigate() to redirect after async actions like login or form submission.
- Use nested <Route> wrappers with <Outlet /> to share Sidebar/Header shells across pages.
- Pass { replace: true } to navigate() on login redirects so Back does not return to login.

## Live Coding Walkthrough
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
