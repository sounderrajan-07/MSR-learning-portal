# Trainer Notes — Day 44: Dynamic Routes, useParams, useNavigate & Nested Layouts

**Schedule:** Month 2 • Week 8 • Day 44 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build parameterized detail pages (/courses/:id), navigate programmatically after login/submit with useNavigate(), and share persistent Sidebars/Navbars via nested <Outlet /> layouts.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Define dynamic segments with :paramName and read them via useParams().
- Use useNavigate() to redirect after async actions like login or form submission.
- Use nested <Route> wrappers with <Outlet /> to share Sidebar/Header shells across pages.
- Pass { replace: true } to navigate() on login redirects so Back does not return to login.

## Live Demo Code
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
