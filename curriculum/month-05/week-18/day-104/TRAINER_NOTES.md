# Trainer Notes — Day 104: Union Types, Generics, Utility Types & tsconfig.json

**Schedule:** Month 5 • Week 18 • Day 104 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Model exact states with Union & Discriminated Union types, write reusable Generic functions (<T>), and leverage Partial<T>, Pick<T>, Omit<T>, and Record<K, V>.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Union types ("student" | "admin") restrict values to exact valid states.
- Generics (<T>) preserve type information across reusable wrappers like ApiResponse<T>.
- Use Partial<T>, Pick<T, K>, and Omit<T, K> to derive DTO types without duplication.
- Use unknown instead of any for untrusted inputs and narrow with typeof/Zod.

## Live Demo Code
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
