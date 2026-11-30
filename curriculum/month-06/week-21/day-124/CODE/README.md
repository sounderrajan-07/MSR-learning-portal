# Day 124 Code Demos — Implementing Auth, JWT & Role-Based Permissions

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
