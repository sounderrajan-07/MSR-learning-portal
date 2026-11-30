# Teaching Script — Day 50: Schema Validation with Zod & zodResolver

## Opening Hook (5 min)
"Today on Day 50, we master **Schema Validation with Zod & zodResolver** — Define single-source-of-truth validation schemas with Zod (z.object, z.string().email(), z.coerce.number(), refine) and plug them into React Hook Form via zodResolver."

## Concept Walkthrough
- Zod validates data shapes at runtime and infers TypeScript types automatically.
- Use zodResolver(schema) to connect Zod schemas directly to React Hook Form.
- Use z.coerce.number() for numeric HTML inputs that arrive as strings.
- Share Zod schemas between frontend forms and Express API validators.

## Live Coding Walkthrough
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
