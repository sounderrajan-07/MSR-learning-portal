# Quiz — Day 50: Schema Validation with Zod & zodResolver

**Q1.** Which Zod method parses without throwing an exception on invalid input?
   A) parse()
   B) safeParse()
   C) tryParse()
   D) check()

**Q2.** Which helper converts numeric string inputs into numbers in Zod?
   A) z.toNumber()
   B) z.coerce.number()
   C) z.parseInt()
   D) z.cast()

**Q3.** Which package bridges Zod with React Hook Form?
   A) @hookform/resolvers/zod
   B) zod-form
   C) react-zod
   D) rhf-schema

**Q4.** Which Zod method implements cross-field rules like password === confirm?
   A) .check()
   B) .refine()
   C) .match()
   D) .where()

**Q5.** Can Zod schemas be reused in Express backend validation?
   A) Yes
   B) No, browser only
   C) Only with Redux
   D) Only in SQL

---
## Answer Key
- **Q1:** B (safeParse())
- **Q2:** B (z.coerce.number())
- **Q3:** A (@hookform/resolvers/zod)
- **Q4:** B (.refine())
- **Q5:** A (Yes)
