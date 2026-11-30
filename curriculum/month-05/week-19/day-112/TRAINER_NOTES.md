# Trainer Notes — Day 112: Route Handlers (API Routes) & Server Actions

**Schedule:** Month 5 • Week 19 • Day 112 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Build backend REST endpoints inside Next.js with app/api/.../route.ts (GET, POST) and handle form mutations directly with "use server" Server Actions + revalidatePath().
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Route Handlers live in app/api/<path>/route.ts and export named HTTP methods (GET, POST, etc.).
- Server Actions ("use server") run securely on the server when invoked by forms or Client Components.
- Always validate inputs (Zod) and check auth inside Server Actions — they are public HTTP endpoints under the hood.
- Call revalidatePath() after mutations to refresh cached Server Component data.

## Live Demo Code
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
