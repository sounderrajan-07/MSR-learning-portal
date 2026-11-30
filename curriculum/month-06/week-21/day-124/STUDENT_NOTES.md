# Day 124: Implementing Auth, JWT & Role-Based Permissions

**Schedule:** Month 6 • Week 21 • Day 124 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Implement Capstone Authentication & RBAC: Register/Login with bcrypt, Access/Refresh JWTs, protect() & requireRole() middlewares, and ownership guards.

## 2. Key Takeaways
- Hash passwords with bcrypt (10-12 rounds) and never return passwordHash in API responses.
- Protect private endpoints with protect() and admin endpoints with requireRole("admin").
- Enforce resource ownership checks on update/delete routes.
- Test 401 and 403 negative cases in Postman/Supertest.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Capstone Auth & RBAC Implementation
- **Checklist:** Register (hashed password), Login (rate-limited + JWT), `/auth/me`, `protect` middleware, `requireRole`, மற்றும் resource ownership check!
