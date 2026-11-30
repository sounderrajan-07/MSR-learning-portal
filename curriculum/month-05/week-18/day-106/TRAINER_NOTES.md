# Trainer Notes — Day 106: Typing Express Request/Response & Mongoose Models

**Schedule:** Month 5 • Week 18 • Day 106 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Type Express route handlers (Request, Response, NextFunction), extend Request with req.user via module augmentation, and type Mongoose/Prisma database models cleanly.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Import Request, Response, NextFunction from express for controller signatures.
- Extend Express.Request via TypeScript declaration merging to type req.user.
- Use Typed Request<Params, ResBody, ReqBody, Query> generics when needed.
- Infer runtime-validated request body types directly from Zod via z.infer<typeof schema>.

## Live Demo Code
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
