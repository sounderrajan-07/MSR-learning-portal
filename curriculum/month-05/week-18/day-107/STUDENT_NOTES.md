# Day 107: Migrating a JS Module to TypeScript Safely

**Schedule:** Month 5 • Week 18 • Day 107 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Adopt TypeScript incrementally in an existing JavaScript codebase using allowJs: true, renaming leaf utility files first, replacing JSDoc/any with strict types, and verifying tsc --noEmit.

## 2. Key Takeaways
- Enable allowJs: true in tsconfig.json to migrate file-by-file without breaking the build.
- Migrate dependency-free leaf modules (utils, types, Zod schemas) before controllers/pages.
- Run npx tsc --noEmit in CI to catch type regressions.
- Replace temporary any annotations with concrete interfaces or unknown.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. JS -> TS Incremental Migration
- **படிப்படியான மாற்றம்:** ஒரே நாளில் 100 files மாற்ற வேண்டாம்!
- **Steps:** 1) `tsconfig.json` (`allowJs: true`), 2) Leaf utilities (`utils/`, `schemas/`) முதலில் `.ts` ஆக்குதல், 3) `tsc --noEmit` சரிபார்த்தல், 4) `strict: true` இயக்குதல்.
