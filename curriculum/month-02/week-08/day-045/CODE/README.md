# Day 45 Code Demos — useRef, useMemo, useCallback & Performance Basics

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
