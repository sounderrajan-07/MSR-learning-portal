# Teaching Script — Day 45: useRef, useMemo, useCallback & Performance Basics

## Opening Hook (5 min)
"Today on Day 45, we master **useRef, useMemo, useCallback & Performance Basics** — Access DOM nodes directly (focus, scroll) and store mutable non-rendering values with useRef, and memoize expensive calculations or callbacks with useMemo and useCallback."

## Concept Walkthrough
- Mutating ref.current does NOT trigger a component re-render.
- Use useRef for DOM focus/scroll and storing timer IDs or previous values.
- Use useMemo to cache expensive derived computations across re-renders.
- Measure first with React DevTools Profiler before prematurely adding useMemo/useCallback everywhere.

## Live Coding Walkthrough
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
