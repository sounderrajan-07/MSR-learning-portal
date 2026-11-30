# Day 103: Why TypeScript? Static Types, Interfaces & Type Inference

**Schedule:** Month 5 • Week 18 • Day 103 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Catch bugs at compile time with TypeScript: primitive annotations, type inference, interfaces vs type aliases, optional properties (?), and strict null checks.

## 2. Key Takeaways
- TypeScript adds static type checking on top of JavaScript and compiles away at runtime.
- Let TypeScript infer obvious variable types; annotate function parameters and return types.
- Use interface for extendable object contracts and type for unions/intersections.
- Enable "strict": true in tsconfig.json for maximum safety.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. TypeScript Basics
- **ஏன் TypeScript?** JS-இல் runtime-இல் வரும் `Cannot read properties of undefined` போன்ற பிழைகளை code எழுதும்போதே (compile time) பிடித்துவிடும்!
- **Interface & Type:** `interface User { id: string; name: string; bio?: string; }` — `?` optional property-ஐக் குறிக்கும்.
