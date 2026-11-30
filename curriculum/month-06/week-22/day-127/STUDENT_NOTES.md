# Day 127: Frontend Shell, Routing & Auth Integration

**Schedule:** Month 6 • Week 22 • Day 127 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Start Capstone Sprint 2: scaffold the React + Tailwind frontend shell (Sidebar, Navbar, Theme toggle), configure Axios + silent refresh, and wire Login/Register + ProtectedRoute.

## 2. Key Takeaways
- Build a responsive app shell with collapsible mobile navigation and persistent <Outlet />.
- Connect AuthContext to /api/v1/auth/me on mount so reloads keep users logged in.
- Wire Axios interceptors for Bearer tokens and 401 silent refresh.
- Add toast notifications for clear login/signup feedback.

## 3. Hands-On Practice Programs
### Program 1: Nested Protected App Shell Routes
```jsx
<Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/items" element={<ItemsPage />} />
</Route>
```
- **Expected Output:** `Protects all inner dashboard routes under one shared AppShell.`
- **Explanation:** Eliminates repeating ProtectedRoute and Sidebar on every page.

### Program 2: Toast Error Wrapper
```javascript
// try { await login(data); toast.success('Welcome back!'); } catch (e) { toast.error(e.response?.data?.message || 'Login failed'); }
```
- **Expected Output:** `Shows clean success/error feedback toasts.`
- **Explanation:** Consistent UX for async auth actions.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Capstone Sprint 2: Frontend Shell & Auth
- **App Shell:** Responsive Sidebar (mobile drawer + desktop fixed), Topbar with User menu, React Router nested `<Outlet />`.
- **Auth Integration:** Axios instance -> AuthContext (`/auth/me`) -> Login/Register forms (RHF + Zod) -> `ProtectedRoute`.
