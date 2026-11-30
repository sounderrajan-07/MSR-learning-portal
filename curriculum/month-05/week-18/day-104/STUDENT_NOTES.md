# Day 104: Union Types, Generics, Utility Types & tsconfig.json

**Schedule:** Month 5 • Week 18 • Day 104 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Model exact states with Union & Discriminated Union types, write reusable Generic functions (<T>), and leverage Partial<T>, Pick<T>, Omit<T>, and Record<K, V>.

## 2. Key Takeaways
- Union types ("student" | "admin") restrict values to exact valid states.
- Generics (<T>) preserve type information across reusable wrappers like ApiResponse<T>.
- Use Partial<T>, Pick<T, K>, and Omit<T, K> to derive DTO types without duplication.
- Use unknown instead of any for untrusted inputs and narrow with typeof/Zod.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Unions, Generics & Utility Types
- **Union Types:** `type Role = 'student' | 'mentor' | 'admin';` — இந்த 3 மதிப்புகள் தவிர வேறு எதுவும் அனுப்ப முடியாது!
- **Generics (`<T>`):** `function wrapApi<T>(data: T): { success: true; data: T }` — எந்த data type-க்கும் type-safe-ஆக வேலை செய்யும்.
- **Utility Types:** `Partial<User>`, `Pick<User, 'id' | 'name'>`, `Omit<User, 'passwordHash'>`.
