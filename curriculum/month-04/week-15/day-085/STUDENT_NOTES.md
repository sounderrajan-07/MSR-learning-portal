# Day 85: Full-Stack Auth Flow: React Login/Register + Protected Routes

**Schedule:** Month 4 • Week 15 • Day 85 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Connect React AuthContext to Express /auth endpoints, persist session state cleanly on reload via /auth/me, and build <ProtectedRoute allowedRoles={["student"]} /> guards.

## 2. Key Takeaways
- Wait for initial authLoading check (/auth/me) before redirecting inside ProtectedRoute.
- Pass allowedRoles prop to ProtectedRoute to enforce student vs admin UI boundaries.
- Remember frontend route guards are for UX; backend protect/requireRole enforces real security.
- Redirect users back to their intended location after login.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Full-Stack Auth in React
- **Session Boot:** App load ஆகும்போது `/api/v1/auth/me` அழைத்து user logged in-ஆ எனச் சரிபார்க்கவும் (`loading` முடியும் வரை redirect செய்யக்கூடாது!).
- **`<ProtectedRoute />`:** Login இல்லையென்றால் `<Navigate to="/login" replace />`; role பொருந்தாவிட்டால் `/unauthorized` அல்லது home-க்கு அனுப்பவும்.
