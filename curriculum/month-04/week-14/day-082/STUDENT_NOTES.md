# Day 82: Role-Based Access Control (RBAC) & Ownership Checks

**Schedule:** Month 4 • Week 14 • Day 82 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Enforce Role-Based Access Control (requireRole("admin", "mentor")) and resource-level ownership/enrollment checks (requireEnrollment) to prevent IDOR vulnerabilities.

## 2. Key Takeaways
- Authentication (401) verifies identity; Authorization/RBAC (403) verifies permissions.
- Always verify resource ownership or enrollment to prevent Insecure Direct Object Reference (IDOR).
- Never accept role or userId from req.body during public signup — force role: "student" server-side.
- Combine protect + requireRole / requireEnrollment cleanly on Express routes.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. RBAC & IDOR Protection
- **RBAC:** `requireRole('admin')` — Student token கொண்டு `/api/v1/admin/users` அழைத்தால் `403 Forbidden` வரும்!
- **Ownership / Enrollment Check (IDOR Defense):** வெறும் login போதாது! User A தன் token-ஐ வைத்து User B-இன் order அல்லது enroll ஆகாத course-ஐப் பார்க்க முடியாமல் `resource.student === req.user.id` சரிபார்க்க வேண்டும்.
