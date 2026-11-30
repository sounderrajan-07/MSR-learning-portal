# Week 18 Assessment Quiz (Days 103–108)

**Q1. (Day 103)** When does TypeScript check types?
   A) Only in the browser at runtime
   B) At compile / build time before execution
   C) Only in MongoDB
   D) Never

**Q2. (Day 103)** What does bio?: string mean in an interface?
   A) bio is required
   B) bio is optional (string | undefined)
   C) bio is a number
   D) bio is readonly

**Q3. (Day 103)** Does TypeScript exist in the final compiled JS sent to browsers?
   A) Yes, as runtime classes
   B) No, type annotations are erased at compile time
   C) Only interfaces remain
   D) Only in CSS

**Q4. (Day 104)** Which utility type makes all properties of T optional (useful for PATCH bodies)?
   A) Required<T>
   B) Partial<T>
   C) Readonly<T>
   D) Omit<T, K>

**Q5. (Day 104)** Which utility type removes passwordHash from User?
   A) Pick<User, "passwordHash">
   B) Omit<User, "passwordHash">
   C) Partial<User>
   D) Record<string, User>

**Q6. (Day 104)** What is a safer alternative to any for unknown JSON payloads?
   A) void
   B) never
   C) unknown
   D) object

**Q7. (Day 105)** Which TypeScript type best describes React children prop?
   A) string
   B) React.ReactNode
   C) HTMLElement
   D) JSX.Tag

**Q8. (Day 105)** How do you type useState when initial value is null and later becomes a User?
   A) useState(null)
   B) useState<User | null>(null)
   C) useState<User>(null)
   D) useState<any>()

**Q9. (Day 105)** What type is e in onChange={(e) => ...} on an <input>?
   A) React.MouseEvent
   B) React.ChangeEvent<HTMLInputElement>
   C) React.FormEvent
   D) EventTarget

**Q10. (Day 106)** How do you derive a TypeScript type automatically from a Zod schema?
   A) z.type(schema)
   B) z.infer<typeof schema>
   C) typeof schema
   D) schema.toTS()

**Q11. (Day 106)** How do you add req.user to Express Request across an entire TS backend?
   A) Modify node_modules
   B) TypeScript module augmentation on Express.Request
   C) Use any everywhere
   D) Edit package.json

**Q12. (Day 106)** Which package provides TypeScript types for Express?
   A) @types/express
   B) express-ts
   C) ts-express-types
   D) types-node

**Q13. (Day 107)** Which tsconfig option lets .js and .ts files coexist during migration?
   A) "allowJs": true
   B) "strict": false
   C) "skipLibCheck": false
   D) "jsx": "none"

**Q14. (Day 107)** Which files should be migrated to TypeScript FIRST?
   A) Root App.jsx
   B) Leaf utility functions and data types with fewest dependencies
   C) node_modules
   D) CSS files

**Q15. (Day 107)** What does tsc --noEmit do?
   A) Deletes JS files
   B) Type-checks the project without writing output files
   C) Runs Vite dev
   D) Deploys to Vercel

**Q16. (Day 108)** What is the biggest benefit of sharing DTO interfaces between Express and React?
   A) Catches API payload mismatches at compile time
   B) Reduces CSS size
   C) Replaces database
   D) Auto-hosts on Vercel

**Q17. (Day 108)** Which command verifies there are zero TypeScript errors before merging?
   A) npx tsc --noEmit
   B) npm test --skip
   C) git status
   D) node -v

**Q18. (Day 108)** Does TypeScript replace the need for Zod validation on Express req.body?
   A) Yes
   B) No, TS types vanish at runtime so Zod is still needed for untrusted HTTP input
   C) Only in GET
   D) Only in React

