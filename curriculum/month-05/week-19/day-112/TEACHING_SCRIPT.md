# Teaching Script — Day 112: Route Handlers (API Routes) & Server Actions

## Opening Hook (5 min)
"Today on Day 112, we master **Route Handlers (API Routes) & Server Actions** — Build backend REST endpoints inside Next.js with app/api/.../route.ts (GET, POST) and handle form mutations directly with "use server" Server Actions + revalidatePath()."

## Concept Walkthrough
- Route Handlers live in app/api/<path>/route.ts and export named HTTP methods (GET, POST, etc.).
- Server Actions ("use server") run securely on the server when invoked by forms or Client Components.
- Always validate inputs (Zod) and check auth inside Server Actions — they are public HTTP endpoints under the hood.
- Call revalidatePath() after mutations to refresh cached Server Component data.

## Live Coding Walkthrough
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
