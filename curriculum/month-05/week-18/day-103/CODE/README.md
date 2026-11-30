# Day 103 Code Demos — Why TypeScript? Static Types, Interfaces & Type Inference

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
