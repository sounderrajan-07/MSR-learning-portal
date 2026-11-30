# Day 50: Schema Validation with Zod & zodResolver

**Schedule:** Month 3 • Week 9 • Day 50 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Define single-source-of-truth validation schemas with Zod (z.object, z.string().email(), z.coerce.number(), refine) and plug them into React Hook Form via zodResolver.

## 2. Key Takeaways
- Zod validates data shapes at runtime and infers TypeScript types automatically.
- Use zodResolver(schema) to connect Zod schemas directly to React Hook Form.
- Use z.coerce.number() for numeric HTML inputs that arrive as strings.
- Share Zod schemas between frontend forms and Express API validators.

## 3. Hands-On Practice Programs
### Program 1: User Signup Zod Schema
```javascript
import { z } from 'zod';
const signupSchema = z.object({
  name: z.string().min(2, 'Name too short'),
  email: z.string().email('Invalid email'),
  age: z.coerce.number().int().min(16),
});
console.log(signupSchema.safeParse({ name: 'Arun', email: 'a@b.com', age: '20' }).success);
```
- **Expected Output:** `true`
- **Explanation:** Coerces "20" to number 20 and validates all fields safely.

### Program 2: Password Confirm with .refine()
```javascript
const pwSchema = z.object({ pw: z.string().min(8), confirm: z.string() })
  .refine(d => d.pw === d.confirm, { message: 'Passwords must match', path: ['confirm'] });
```
- **Expected Output:** `Attaches cross-field mismatch error to confirm field.`
- **Explanation:** Uses Zod refine() for multi-field validation.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Zod Schema Validation
- **Zod என்றால் என்ன?** TypeScript/JS-க்கான schema validation library. Frontend (RHF `zodResolver`) மற்றும் Backend (Express middleware) இரண்டிலும் ஒரே schema-வைப் பயன்படுத்தலாம்!
- **Coercion:** Form inputs string-ஆக வருவதால் எண்களுக்கு `z.coerce.number().min(1)` பயன்படுகிறது.
