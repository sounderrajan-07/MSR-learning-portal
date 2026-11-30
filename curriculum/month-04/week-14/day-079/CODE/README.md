# Day 79 Code Demos — Auth Concepts, Password Hashing with bcrypt

### Program 1: Hashing & Verifying Password with bcryptjs
```javascript
import bcrypt from 'bcryptjs';
const hash = await bcrypt.hash('Student@123', 10);
const ok = await bcrypt.compare('Student@123', hash);
console.log('Verified:', ok, 'Prefix:', hash.slice(0, 4));
```
- **Expected Output:** `Verified: true Prefix: $2b$ (or $2a$)`
- **Explanation:** Demonstrates salted bcrypt hashing and verification.

### Program 2: Generic Auth Failure Guard
```javascript
const AUTH_FAIL_MSG = 'Invalid email or password';
console.log(AUTH_FAIL_MSG);
```
- **Expected Output:** `Invalid email or password`
- **Explanation:** Prevents email enumeration by returning identical errors for wrong email or wrong password.
