# Day 79: Auth Concepts, Password Hashing with bcrypt

**Schedule:** Month 4 • Week 14 • Day 79 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Distinguish Authentication vs Authorization, understand why plain-text and fast hashes (MD5/SHA256) are unsafe for passwords, and hash/verify passwords with bcryptjs + salt rounds.

## 2. Key Takeaways
- Never store plain-text or reversible encrypted passwords; always hash with bcrypt or Argon2.
- bcrypt automatically generates a unique per-user random salt inside the hash.
- Use bcrypt.compare(plain, hash) to verify passwords in constant time.
- Return generic "Invalid email or password" on login failure so attackers cannot enumerate emails.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Authentication & Password Hashing (`bcrypt`)
- **AuthN vs AuthZ:** Authentication = "நீங்கள் யார்?" (Login). Authorization = "உங்களுக்கு என்ன அனுமதி?" (Admin vs Student).
- **ஏன் `bcrypt`?** Plain password அல்லது fast MD5/SHA256-ஐ brute-force மூலம் உடைக்கலாம். `bcrypt` **Salt + Cost Factor (10–12 rounds)** சேர்த்து மெதுவாகவும் பாதுகாப்பாகவும் hash செய்யும்!
