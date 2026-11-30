# Trainer Notes — Day 103: Why TypeScript? Static Types, Interfaces & Type Inference

**Schedule:** Month 5 • Week 18 • Day 103 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Catch bugs at compile time with TypeScript: primitive annotations, type inference, interfaces vs type aliases, optional properties (?), and strict null checks.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- TypeScript adds static type checking on top of JavaScript and compiles away at runtime.
- Let TypeScript infer obvious variable types; annotate function parameters and return types.
- Use interface for extendable object contracts and type for unions/intersections.
- Enable "strict": true in tsconfig.json for maximum safety.

## Live Demo Code
### Program 1: Typed User Interface & Function
```typescript
interface Student {
  id: string;
  name: string;
  xp: number;
  bio?: string;
}
function formatBadge(s: Student): string {
  return `${s.name} (${s.xp} XP)`;
}
```
- **Expected Output:** `Compile-time checked Student contract and return type.`
- **Explanation:** Prevents typos like s.nmae before code ever runs.

### Program 2: Explicit Array & Record Types
```typescript
const tags: string[] = ['TS', 'React'];
const scores: Record<string, number> = { quiz1: 95, quiz2: 88 };
```
- **Expected Output:** `Typed array and dictionary map.`
- **Explanation:** Uses Record<K, V> utility for key-value maps.
