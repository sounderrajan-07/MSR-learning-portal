# Quiz — Day 107: Migrating a JS Module to TypeScript Safely

**Q1.** Which tsconfig option lets .js and .ts files coexist during migration?
   A) "allowJs": true
   B) "strict": false
   C) "skipLibCheck": false
   D) "jsx": "none"

**Q2.** Which files should be migrated to TypeScript FIRST?
   A) Root App.jsx
   B) Leaf utility functions and data types with fewest dependencies
   C) node_modules
   D) CSS files

**Q3.** What does tsc --noEmit do?
   A) Deletes JS files
   B) Type-checks the project without writing output files
   C) Runs Vite dev
   D) Deploys to Vercel

**Q4.** Why avoid leaving "any" throughout migrated files?
   A) Defeats the purpose of TypeScript safety
   B) Breaks npm
   C) Slows CSS
   D) Disables Git

**Q5.** Which tool validates runtime data that TypeScript compile-time types cannot check?
   A) Zod
   B) Prettier
   C) Helmet
   D) Morgan

---
## Answer Key
- **Q1:** A ("allowJs": true)
- **Q2:** B (Leaf utility functions and data types with fewest dependencies)
- **Q3:** B (Type-checks the project without writing output files)
- **Q4:** A (Defeats the purpose of TypeScript safety)
- **Q5:** A (Zod)
