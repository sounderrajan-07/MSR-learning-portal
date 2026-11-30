# Solutions — Day 112: Route Handlers (API Routes) & Server Actions

### Program 1: Next.js Route Handler (route.ts)
```typescript
// app/api/health/route.ts
export async function GET() {
  return Response.json({ ok: true, timestamp: Date.now() });
}
```
- **Expected Output:** `Responds with JSON 200 OK at /api/health.`
- **Explanation:** Uses Web standard Response.json() inside Next.js Route Handler.

### Program 2: Server Action Pattern
```typescript
// 'use server';
// export async function createTodo(formData: FormData) {
//   const title = String(formData.get('title') || '').trim();
//   if (!title) return { error: 'Title required' };
//   // save to DB, then revalidatePath('/todos');
// }
```
- **Expected Output:** `Validates FormData on server and revalidates cached route.`
- **Explanation:** Clean progressive-enhancement mutation pattern.
