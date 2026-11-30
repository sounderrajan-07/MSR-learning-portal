# Day 82 Code Demos — Role-Based Access Control (RBAC) & Ownership Checks

### Program 1: Ownership / Admin Check Helper
```javascript
function canAccessResource(user, resourceOwnerId) {
  return user.role === 'admin' || String(user._id) === String(resourceOwnerId);
}
console.log(canAccessResource({ _id: 'u1', role: 'student' }, 'u2'));
```
- **Expected Output:** `false`
- **Explanation:** Blocks Student u1 from accessing Student u2 private resource (IDOR defense).

### Program 2: Route-Level RBAC Chain
```javascript
// router.post('/admin/courses', protect, requireRole('admin'), createCourse);
```
- **Expected Output:** `Chains authentication (protect) then authorization (requireRole).`
- **Explanation:** Standard RBAC middleware ordering.
