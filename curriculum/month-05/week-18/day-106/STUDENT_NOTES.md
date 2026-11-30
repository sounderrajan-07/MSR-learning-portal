# Day 106: Typing Express Request/Response & Mongoose Models

**Schedule:** Month 5 • Week 18 • Day 106 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Type Express route handlers (Request, Response, NextFunction), extend Request with req.user via module augmentation, and type Mongoose/Prisma database models cleanly.

## 2. Key Takeaways
- Import Request, Response, NextFunction from express for controller signatures.
- Extend Express.Request via TypeScript declaration merging to type req.user.
- Use Typed Request<Params, ResBody, ReqBody, Query> generics when needed.
- Infer runtime-validated request body types directly from Zod via z.infer<typeof schema>.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Typing Express & Database Models
- **Express Types:** `import type { Request, Response, NextFunction } from 'express';`.
- **`req.user` Augmentation:** `declare global { namespace Express { interface Request { user?: AuthUser; } } }` மூலம் அனைத்து routes-இலும் `req.user` autocomplete கிடைக்கும்!
