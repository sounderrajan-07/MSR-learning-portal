# Day 108: Mini Project Lab: TypeScript Migration of React + Express

**Schedule:** Month 5 • Week 18 • Day 108 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Complete P17: migrate a React + Express Task/Course module end-to-end to TypeScript with shared API DTO types, strict tsc --noEmit passing, and typed hooks/controllers.

## 2. Key Takeaways
- Share entity interfaces between Express responses and React Axios calls.
- Ensure both client and server pass tsc --noEmit with zero errors.
- Combine Zod runtime validation with z.infer compile-time types.
- Verify full build (npm run build) succeeds after migration.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Mini Project Lab (P17): Full-Stack TypeScript Migration
- **Deliverable:** Shared `ApiResponse<T>` & entity interfaces, typed Express routes/controllers, typed React components/hooks, மற்றும் `tsc --noEmit` zero errors!
