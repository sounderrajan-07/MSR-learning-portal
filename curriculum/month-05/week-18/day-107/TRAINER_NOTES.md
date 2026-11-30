# Trainer Notes — Day 107: Migrating a JS Module to TypeScript Safely

**Schedule:** Month 5 • Week 18 • Day 107 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Adopt TypeScript incrementally in an existing JavaScript codebase using allowJs: true, renaming leaf utility files first, replacing JSDoc/any with strict types, and verifying tsc --noEmit.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Enable allowJs: true in tsconfig.json to migrate file-by-file without breaking the build.
- Migrate dependency-free leaf modules (utils, types, Zod schemas) before controllers/pages.
- Run npx tsc --noEmit in CI to catch type regressions.
- Replace temporary any annotations with concrete interfaces or unknown.

## Live Demo Code
### Program 1: Incremental Migration tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "allowJs": true,
    "strict": true,
    "noEmit": true
  }
}
```
- **Expected Output:** `Allows mixed .js and .ts files while enforcing strict checking on .ts files.`
- **Explanation:** Safe starting configuration for incremental JS-to-TS migration.

### Program 2: Migrating a Pure Formatter Helper
```typescript
export function formatINR(amount: number): string {
  return `Rs.${amount.toLocaleString('en-IN')}`;
}
```
- **Expected Output:** `Leaf helper migrated cleanly from .js to .ts.`
- **Explanation:** Zero external dependencies; ideal first migration target.
