# Teaching Script — Day 82: Role-Based Access Control (RBAC) & Ownership Checks

## Opening Hook (5 min)
"Today on Day 82, we master **Role-Based Access Control (RBAC) & Ownership Checks** — Enforce Role-Based Access Control (requireRole("admin", "mentor")) and resource-level ownership/enrollment checks (requireEnrollment) to prevent IDOR vulnerabilities."

## Concept Walkthrough
- Authentication (401) verifies identity; Authorization/RBAC (403) verifies permissions.
- Always verify resource ownership or enrollment to prevent Insecure Direct Object Reference (IDOR).
- Never accept role or userId from req.body during public signup — force role: "student" server-side.
- Combine protect + requireRole / requireEnrollment cleanly on Express routes.

## Live Coding Walkthrough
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
