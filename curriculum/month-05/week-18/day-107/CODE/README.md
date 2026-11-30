# Day 107 Code Demos — Migrating a JS Module to TypeScript Safely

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
