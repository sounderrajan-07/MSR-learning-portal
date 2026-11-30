# Teaching Script — Day 127: Frontend Shell, Routing & Auth Integration

## Opening Hook (5 min)
"Today on Day 127, we master **Frontend Shell, Routing & Auth Integration** — Start Capstone Sprint 2: scaffold the React + Tailwind frontend shell (Sidebar, Navbar, Theme toggle), configure Axios + silent refresh, and wire Login/Register + ProtectedRoute."

## Concept Walkthrough
- Build a responsive app shell with collapsible mobile navigation and persistent <Outlet />.
- Connect AuthContext to /api/v1/auth/me on mount so reloads keep users logged in.
- Wire Axios interceptors for Bearer tokens and 401 silent refresh.
- Add toast notifications for clear login/signup feedback.

## Live Coding Walkthrough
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
