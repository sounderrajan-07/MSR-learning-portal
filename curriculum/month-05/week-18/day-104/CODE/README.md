# Day 104 Code Demos — Union Types, Generics, Utility Types & tsconfig.json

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
