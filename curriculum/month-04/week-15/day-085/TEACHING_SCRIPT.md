# Teaching Script — Day 85: Full-Stack Auth Flow: React Login/Register + Protected Routes

## Opening Hook (5 min)
"Today on Day 85, we master **Full-Stack Auth Flow: React Login/Register + Protected Routes** — Connect React AuthContext to Express /auth endpoints, persist session state cleanly on reload via /auth/me, and build <ProtectedRoute allowedRoles={["student"]} /> guards."

## Concept Walkthrough
- Wait for initial authLoading check (/auth/me) before redirecting inside ProtectedRoute.
- Pass allowedRoles prop to ProtectedRoute to enforce student vs admin UI boundaries.
- Remember frontend route guards are for UX; backend protect/requireRole enforces real security.
- Redirect users back to their intended location after login.

## Live Coding Walkthrough
### Program 1: ProtectedRoute Component
```jsx
import { Navigate } from 'react-router-dom';
export function ProtectedRoute({ user, loading, allowedRoles, children }) {
  if (loading) return <div>Checking session...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}
```
- **Expected Output:** `Guards routes cleanly without flashing /login during initial session check.`
- **Explanation:** Handles loading, unauthenticated, and unauthorized role states.

### Program 2: Role-Based Post-Login Redirect
```javascript
const getHomeByRole = (role) => (role === 'admin' ? '/admin/dashboard' : '/student/dashboard');
console.log(getHomeByRole('admin'), getHomeByRole('student'));
```
- **Expected Output:** `/admin/dashboard /student/dashboard`
- **Explanation:** Routes users straight to their role dashboard after sign-in.
