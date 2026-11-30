# Day 50 Code Demos — Schema Validation with Zod & zodResolver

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
