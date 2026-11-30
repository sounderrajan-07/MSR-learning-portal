# Quiz — Day 74: Mongoose Connections, Schemas, Types & Validation

**Q1.** What does { timestamps: true } add to a Mongoose schema?
   A) expiresAt
   B) createdAt and updatedAt
   C) deletedAt
   D) version

**Q2.** Which schema option restricts a string field to a fixed list of values?
   A) match
   B) enum
   C) allow
   D) set

**Q3.** Which option removes leading/trailing whitespace on String fields?
   A) clean: true
   B) trim: true
   C) strip: true
   D) lowercase: true

**Q4.** Does unique: true create a validator or a MongoDB unique index?
   A) A MongoDB unique index
   B) A regex
   C) A CSS rule
   D) A cookie

**Q5.** What should happen if DB connection fails at server startup?
   A) Ignore silently
   B) Log error and fail fast
   C) Return 200 OK
   D) Delete .env

---
## Answer Key
- **Q1:** B (createdAt and updatedAt)
- **Q2:** B (enum)
- **Q3:** B (trim: true)
- **Q4:** A (A MongoDB unique index)
- **Q5:** B (Log error and fail fast)
