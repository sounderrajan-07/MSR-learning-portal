# Trainer Notes — Day 124: Implementing Auth, JWT & Role-Based Permissions

**Schedule:** Month 6 • Week 21 • Day 124 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Implement Capstone Authentication & RBAC: Register/Login with bcrypt, Access/Refresh JWTs, protect() & requireRole() middlewares, and ownership guards.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Hash passwords with bcrypt (10-12 rounds) and never return passwordHash in API responses.
- Protect private endpoints with protect() and admin endpoints with requireRole("admin").
- Enforce resource ownership checks on update/delete routes.
- Test 401 and 403 negative cases in Postman/Supertest.

## Live Demo Code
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
