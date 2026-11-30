# Trainer Notes — Day 79: Auth Concepts, Password Hashing with bcrypt

**Schedule:** Month 4 • Week 14 • Day 79 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Distinguish Authentication vs Authorization, understand why plain-text and fast hashes (MD5/SHA256) are unsafe for passwords, and hash/verify passwords with bcryptjs + salt rounds.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Never store plain-text or reversible encrypted passwords; always hash with bcrypt or Argon2.
- bcrypt automatically generates a unique per-user random salt inside the hash.
- Use bcrypt.compare(plain, hash) to verify passwords in constant time.
- Return generic "Invalid email or password" on login failure so attackers cannot enumerate emails.

## Live Demo Code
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
