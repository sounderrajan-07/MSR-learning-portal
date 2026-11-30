# Quiz — Day 106: Typing Express Request/Response & Mongoose Models

**Q1.** How do you derive a TypeScript type automatically from a Zod schema?
   A) z.type(schema)
   B) z.infer<typeof schema>
   C) typeof schema
   D) schema.toTS()

**Q2.** How do you add req.user to Express Request across an entire TS backend?
   A) Modify node_modules
   B) TypeScript module augmentation on Express.Request
   C) Use any everywhere
   D) Edit package.json

**Q3.** Which package provides TypeScript types for Express?
   A) @types/express
   B) express-ts
   C) ts-express-types
   D) types-node

**Q4.** What is the benefit of Prisma Client with TypeScript?
   A) Generates full type-safe DB query and model types automatically
   B) Replaces PostgreSQL
   C) Adds CSS
   D) Skips migrations

**Q5.** Which TS import keyword avoids emitting unused type-only imports at runtime?
   A) import type { Request }
   B) require type
   C) const type
   D) export default

---
## Answer Key
- **Q1:** B (z.infer<typeof schema>)
- **Q2:** B (TypeScript module augmentation on Express.Request)
- **Q3:** A (@types/express)
- **Q4:** A (Generates full type-safe DB query and model types automatically)
- **Q5:** A (import type { Request })
