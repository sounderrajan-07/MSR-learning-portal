# Teaching Script — Day 106: Typing Express Request/Response & Mongoose Models

## Opening Hook (5 min)
"Today on Day 106, we master **Typing Express Request/Response & Mongoose Models** — Type Express route handlers (Request, Response, NextFunction), extend Request with req.user via module augmentation, and type Mongoose/Prisma database models cleanly."

## Concept Walkthrough
- Import Request, Response, NextFunction from express for controller signatures.
- Extend Express.Request via TypeScript declaration merging to type req.user.
- Use Typed Request<Params, ResBody, ReqBody, Query> generics when needed.
- Infer runtime-validated request body types directly from Zod via z.infer<typeof schema>.

## Live Coding Walkthrough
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
