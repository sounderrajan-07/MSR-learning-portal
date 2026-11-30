# Teaching Script — Day 107: Migrating a JS Module to TypeScript Safely

## Opening Hook (5 min)
"Today on Day 107, we master **Migrating a JS Module to TypeScript Safely** — Adopt TypeScript incrementally in an existing JavaScript codebase using allowJs: true, renaming leaf utility files first, replacing JSDoc/any with strict types, and verifying tsc --noEmit."

## Concept Walkthrough
- Enable allowJs: true in tsconfig.json to migrate file-by-file without breaking the build.
- Migrate dependency-free leaf modules (utils, types, Zod schemas) before controllers/pages.
- Run npx tsc --noEmit in CI to catch type regressions.
- Replace temporary any annotations with concrete interfaces or unknown.

## Live Coding Walkthrough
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
