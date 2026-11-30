# Trainer Notes — Day 127: Frontend Shell, Routing & Auth Integration

**Schedule:** Month 6 • Week 22 • Day 127 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Start Capstone Sprint 2: scaffold the React + Tailwind frontend shell (Sidebar, Navbar, Theme toggle), configure Axios + silent refresh, and wire Login/Register + ProtectedRoute.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Build a responsive app shell with collapsible mobile navigation and persistent <Outlet />.
- Connect AuthContext to /api/v1/auth/me on mount so reloads keep users logged in.
- Wire Axios interceptors for Bearer tokens and 401 silent refresh.
- Add toast notifications for clear login/signup feedback.

## Live Demo Code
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
