# Trainer Notes — Day 108: Mini Project Lab: TypeScript Migration of React + Express

**Schedule:** Month 5 • Week 18 • Day 108 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Complete P17: migrate a React + Express Task/Course module end-to-end to TypeScript with shared API DTO types, strict tsc --noEmit passing, and typed hooks/controllers.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Share entity interfaces between Express responses and React Axios calls.
- Ensure both client and server pass tsc --noEmit with zero errors.
- Combine Zod runtime validation with z.infer compile-time types.
- Verify full build (npm run build) succeeds after migration.

## Live Demo Code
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
