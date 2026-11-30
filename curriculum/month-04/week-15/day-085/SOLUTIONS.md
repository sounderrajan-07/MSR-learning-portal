# Solutions — Day 85: Full-Stack Auth Flow: React Login/Register + Protected Routes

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
