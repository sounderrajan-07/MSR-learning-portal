# Solutions — Day 127: Frontend Shell, Routing & Auth Integration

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
