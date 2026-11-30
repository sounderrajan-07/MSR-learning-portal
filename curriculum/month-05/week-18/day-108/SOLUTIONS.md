# Solutions — Day 108: Mini Project Lab: TypeScript Migration of React + Express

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
