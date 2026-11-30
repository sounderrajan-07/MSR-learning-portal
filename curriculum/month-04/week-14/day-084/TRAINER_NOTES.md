# Trainer Notes — Day 84: Mini Project Lab: Production Auth & RBAC System

**Schedule:** Month 4 • Week 14 • Day 84 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build P13: a complete production Auth & RBAC backend + Postman suite supporting Register, Login, Refresh Token rotation, Logout, Forgot/Reset Password, and Admin-only user management.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Integrates bcrypt, JWT access/refresh tokens, protect(), requireRole(), and rate limiting.
- Implement account lockout after N consecutive failed login attempts.
- Invalidate stored refreshTokenHash on logout.
- Verify 401 (no token), 403 (wrong role), and 200 (authorized) in Postman.

## Live Demo Code
### Program 1: Refresh Token Rotation Flow
```javascript
// 1. Verify refresh token -> 2. Compare hash with DB user.refreshTokenHash
// 3. Issue new accessToken + new refreshToken -> 4. Save new hash in DB
console.log('Refresh rotation prevents stolen token reuse');
```
- **Expected Output:** `Refresh rotation prevents stolen token reuse`
- **Explanation:** Core pattern for secure long-lived sessions.

### Program 2: Lockout Check Helper
```javascript
const isLocked = (user) => Boolean(user.lockUntil && new Date(user.lockUntil) > new Date());
console.log(isLocked({ lockUntil: new Date(Date.now() + 60000) }));
```
- **Expected Output:** `true`
- **Explanation:** Checks temporary brute-force account lock.
