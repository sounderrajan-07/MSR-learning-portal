# Teaching Script — Day 80: JSON Web Tokens (JWT): Signing, Verifying & Refresh Flow

## Opening Hook (5 min)
"Today on Day 80, we master **JSON Web Tokens (JWT): Signing, Verifying & Refresh Flow** — Understand JWT structure (Header.Payload.Signature), stateless verification with jsonwebtoken, short-lived Access Tokens (15m) paired with Refresh Tokens (7d), and token rotation."

## Concept Walkthrough
- JWT payloads are Base64URL-encoded (readable by anyone), NOT encrypted — never put secrets in claims.
- Sign short-lived Access Tokens (15m) and store hashed Refresh Tokens (7d) for revocation.
- Verify tokens with jwt.verify(token, secret) which checks both signature and exp.
- Use separate secrets for JWT_ACCESS_SECRET and JWT_REFRESH_SECRET.

## Live Coding Walkthrough
### Program 1: Signing & Verifying a JWT
```javascript
import jwt from 'jsonwebtoken';
const secret = 'demo_secret_key_32_characters_long';
const token = jwt.sign({ sub: 'user_1', role: 'student' }, secret, { expiresIn: '15m' });
const decoded = jwt.verify(token, secret);
console.log(decoded.sub, decoded.role);
```
- **Expected Output:** `user_1 student`
- **Explanation:** Signs a 15-minute JWT and verifies signature + expiration.

### Program 2: Token Parts Inspection
```javascript
// A JWT always has 3 dot-separated parts: header.payload.signature
console.log('Parts:', 'a.b.c'.split('.').length);
```
- **Expected Output:** `Parts: 3`
- **Explanation:** Illustrates the 3-segment JWT format.
