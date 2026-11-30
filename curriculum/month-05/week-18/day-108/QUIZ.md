# Quiz — Day 108: Mini Project Lab: TypeScript Migration of React + Express

**Q1.** What is the biggest benefit of sharing DTO interfaces between Express and React?
   A) Catches API payload mismatches at compile time
   B) Reduces CSS size
   C) Replaces database
   D) Auto-hosts on Vercel

**Q2.** Which command verifies there are zero TypeScript errors before merging?
   A) npx tsc --noEmit
   B) npm test --skip
   C) git status
   D) node -v

**Q3.** Does TypeScript replace the need for Zod validation on Express req.body?
   A) Yes
   B) No, TS types vanish at runtime so Zod is still needed for untrusted HTTP input
   C) Only in GET
   D) Only in React

**Q4.** What should priority: "low" | "medium" | "high" prevent?
   A) Passing invalid typos like "urgent"
   B) Rendering JSX
   C) Using arrays
   D) Storing JSON

**Q5.** What must pass before deploying a TS Vite app?
   A) tsc && vite build
   B) Only vite dev
   C) Only git push
   D) CSS lint only

---
## Answer Key
- **Q1:** A (Catches API payload mismatches at compile time)
- **Q2:** A (npx tsc --noEmit)
- **Q3:** B (No, TS types vanish at runtime so Zod is still needed for untrusted HTTP input)
- **Q4:** A (Passing invalid typos like "urgent")
- **Q5:** A (tsc && vite build)
