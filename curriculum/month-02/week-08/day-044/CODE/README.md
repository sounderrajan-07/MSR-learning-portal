# Day 44 Code Demos — Dynamic Routes, useParams, useNavigate & Nested Layouts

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
