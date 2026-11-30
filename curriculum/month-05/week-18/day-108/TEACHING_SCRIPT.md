# Teaching Script — Day 108: Mini Project Lab: TypeScript Migration of React + Express

## Opening Hook (5 min)
"Today on Day 108, we master **Mini Project Lab: TypeScript Migration of React + Express** — Complete P17: migrate a React + Express Task/Course module end-to-end to TypeScript with shared API DTO types, strict tsc --noEmit passing, and typed hooks/controllers."

## Concept Walkthrough
- Share entity interfaces between Express responses and React Axios calls.
- Ensure both client and server pass tsc --noEmit with zero errors.
- Combine Zod runtime validation with z.infer compile-time types.
- Verify full build (npm run build) succeeds after migration.

## Live Coding Walkthrough
### Program 1: Shared Full-Stack Task DTO
```typescript
export interface TaskDTO {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
}
```
- **Expected Output:** `Shared contract guaranteeing frontend and backend field alignment.`
- **Explanation:** Eliminates field-name mismatches across the network boundary.

### Program 2: Typed Axios Fetch Helper
```typescript
// async function fetchTasks(): Promise<TaskDTO[]> {
//   const res = await api.get<{ data: TaskDTO[] }>('/tasks');
//   return res.data.data;
// }
```
- **Expected Output:** `Returns strongly typed TaskDTO[] to React components.`
- **Explanation:** Provides end-to-end IDE autocomplete from DB to JSX.
