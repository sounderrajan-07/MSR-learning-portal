# Trainer Notes — Day 45: useRef, useMemo, useCallback & Performance Basics

**Schedule:** Month 2 • Week 8 • Day 45 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Access DOM nodes directly (focus, scroll) and store mutable non-rendering values with useRef, and memoize expensive calculations or callbacks with useMemo and useCallback.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Mutating ref.current does NOT trigger a component re-render.
- Use useRef for DOM focus/scroll and storing timer IDs or previous values.
- Use useMemo to cache expensive derived computations across re-renders.
- Measure first with React DevTools Profiler before prematurely adding useMemo/useCallback everywhere.

## Live Demo Code
### Program 1: Auto-Focusing Search Input with useRef
```jsx
import { useEffect, useRef } from 'react';
export function SearchBox() {
  const inputRef = useRef(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
  return <input ref={inputRef} placeholder="Search lessons..." />;
}
```
- **Expected Output:** `Automatically focuses the search input on mount.`
- **Explanation:** Attaches ref to DOM input and calls .focus() inside useEffect.

### Program 2: Memoizing Filtered List with useMemo
```jsx
const visible = useMemo(
  () => items.filter(i => i.title.toLowerCase().includes(query.toLowerCase())),
  [items, query]
);
```
- **Expected Output:** `Recomputes filter only when items or query changes.`
- **Explanation:** Prevents re-filtering on unrelated parent state updates.
