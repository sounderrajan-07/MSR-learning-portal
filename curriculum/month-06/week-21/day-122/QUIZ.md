# Quiz — Day 122: Database Schema Design (5+ Entities) & API Contract

**Q1.** Why finalize the API Contract before building UI screens?
   A) Frontend and backend can be built cleanly against agreed JSON shapes
   B) Skips database
   C) Avoids CSS
   D) Required by Vite

**Q2.** Where should unique constraints like User.email be enforced?
   A) Frontend only
   B) Database schema level (unique index)
   C) CSS
   D) README

**Q3.** Why create a seed script early in Sprint 1?
   A) Provides realistic test data immediately across local and cloud DBs
   B) Deletes tables
   C) Replaces auth
   D) Skips testing

**Q4.** What helps prevent duplicate join records (e.g. same student enrolled twice)?
   A) Compound unique index @@unique([student, course])
   B) setTimeout
   C) CSS class
   D) localStorage

**Q5.** How many core entities does the Capstone schema target?
   A) 1
   B) 2
   C) 5+ interconnected entities
   D) 0

---
## Answer Key
- **Q1:** A (Frontend and backend can be built cleanly against agreed JSON shapes)
- **Q2:** B (Database schema level (unique index))
- **Q3:** A (Provides realistic test data immediately across local and cloud DBs)
- **Q4:** A (Compound unique index @@unique([student, course]))
- **Q5:** C (5+ interconnected entities)
