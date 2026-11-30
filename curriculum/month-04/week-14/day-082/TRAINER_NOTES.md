# Trainer Notes — Day 82: Role-Based Access Control (RBAC) & Ownership Checks

**Schedule:** Month 4 • Week 14 • Day 82 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Enforce Role-Based Access Control (requireRole("admin", "mentor")) and resource-level ownership/enrollment checks (requireEnrollment) to prevent IDOR vulnerabilities.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Authentication (401) verifies identity; Authorization/RBAC (403) verifies permissions.
- Always verify resource ownership or enrollment to prevent Insecure Direct Object Reference (IDOR).
- Never accept role or userId from req.body during public signup — force role: "student" server-side.
- Combine protect + requireRole / requireEnrollment cleanly on Express routes.

## Live Demo Code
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
