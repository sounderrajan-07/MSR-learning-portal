# Day 84: Mini Project Lab: Production Auth & RBAC System

**Schedule:** Month 4 • Week 14 • Day 84 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Build P13: a complete production Auth & RBAC backend + Postman suite supporting Register, Login, Refresh Token rotation, Logout, Forgot/Reset Password, and Admin-only user management.

## 2. Key Takeaways
- Integrates bcrypt, JWT access/refresh tokens, protect(), requireRole(), and rate limiting.
- Implement account lockout after N consecutive failed login attempts.
- Invalidate stored refreshTokenHash on logout.
- Verify 401 (no token), 403 (wrong role), and 200 (authorized) in Postman.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P13): Production Auth & RBAC
- **Full Auth Lifecycle:** Register (bcrypt) -> Login (Access 15m + Refresh 7d + failed-attempt lock) -> `/auth/refresh` -> `/auth/me` -> Logout -> Admin User Approve/Suspend.
