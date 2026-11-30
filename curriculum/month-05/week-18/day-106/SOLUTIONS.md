# Solutions — Day 106: Typing Express Request/Response & Mongoose Models

### Program 1: Inferring Express Body Type from Zod
```typescript
import { z } from 'zod';
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });
type LoginBody = z.infer<typeof loginSchema>;
```
- **Expected Output:** `Zero duplication: runtime Zod validator and compile-time TS type stay in sync.`
- **Explanation:** Uses z.infer to derive LoginBody automatically.

### Program 2: Typed Express Health Handler
```typescript
// import type { Request, Response } from 'express';
// export const health = (_req: Request, res: Response) => res.json({ ok: true });
```
- **Expected Output:** `Type-safe Express route handler.`
- **Explanation:** Checks res.json and req properties at compile time.
