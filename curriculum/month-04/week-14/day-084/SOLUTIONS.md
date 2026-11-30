# Solutions — Day 84: Mini Project Lab: Production Auth & RBAC System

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
