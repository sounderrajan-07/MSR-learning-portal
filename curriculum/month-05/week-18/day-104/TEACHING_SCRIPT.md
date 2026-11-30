# Teaching Script — Day 104: Union Types, Generics, Utility Types & tsconfig.json

## Opening Hook (5 min)
"Today on Day 104, we master **Union Types, Generics, Utility Types & tsconfig.json** — Model exact states with Union & Discriminated Union types, write reusable Generic functions (<T>), and leverage Partial<T>, Pick<T>, Omit<T>, and Record<K, V>."

## Concept Walkthrough
- Union types ("student" | "admin") restrict values to exact valid states.
- Generics (<T>) preserve type information across reusable wrappers like ApiResponse<T>.
- Use Partial<T>, Pick<T, K>, and Omit<T, K> to derive DTO types without duplication.
- Use unknown instead of any for untrusted inputs and narrow with typeof/Zod.

## Live Coding Walkthrough
### Program 1: Generic ApiResponse<T> Wrapper
```typescript
interface ApiResponse<T> { success: boolean; data: T; }
function ok<T>(data: T): ApiResponse<T> { return { success: true, data }; }
```
- **Expected Output:** `Preserves exact type of data inside ApiResponse<T>.`
- **Explanation:** Reusable generic API envelope type.

### Program 2: Safe PublicUser via Omit
```typescript
interface UserDoc { id: string; email: string; passwordHash: string; }
type PublicUser = Omit<UserDoc, 'passwordHash'>;
```
- **Expected Output:** `PublicUser excludes passwordHash at type level.`
- **Explanation:** Uses built-in Omit utility type.
