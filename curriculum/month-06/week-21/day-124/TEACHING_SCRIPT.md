# Teaching Script — Day 124: Implementing Auth, JWT & Role-Based Permissions

## Opening Hook (5 min)
"Today on Day 124, we master **Implementing Auth, JWT & Role-Based Permissions** — Implement Capstone Authentication & RBAC: Register/Login with bcrypt, Access/Refresh JWTs, protect() & requireRole() middlewares, and ownership guards."

## Concept Walkthrough
- Hash passwords with bcrypt (10-12 rounds) and never return passwordHash in API responses.
- Protect private endpoints with protect() and admin endpoints with requireRole("admin").
- Enforce resource ownership checks on update/delete routes.
- Test 401 and 403 negative cases in Postman/Supertest.

## Live Coding Walkthrough
### Program 1: Safe User Projection Helper
```javascript
const toPublicUser = ({ id, name, email, role }) => ({ id, name, email, role });
console.log(toPublicUser({ id: '1', name: 'Asha', email: 'a@x.com', role: 'student', passwordHash: 'secret' }));
```
- **Expected Output:** `{ id: '1', name: 'Asha', email: 'a@x.com', role: 'student' }`
- **Explanation:** Guarantees sensitive hashes are stripped before sending JSON.

### Program 2: RBAC Route Protection
```javascript
// router.use(protect);
// router.delete('/users/:id', requireRole('admin'), deleteUser);
```
- **Expected Output:** `Applies JWT auth to all routes and restricts delete to admins.`
- **Explanation:** Clean router-level auth guard.
