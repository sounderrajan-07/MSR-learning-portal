# Day 45: useRef, useMemo, useCallback & Performance Basics

**Schedule:** Month 2 • Week 8 • Day 45 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Access DOM nodes directly (focus, scroll) and store mutable non-rendering values with useRef, and memoize expensive calculations or callbacks with useMemo and useCallback.

## 2. Key Takeaways
- Mutating ref.current does NOT trigger a component re-render.
- Use useRef for DOM focus/scroll and storing timer IDs or previous values.
- Use useMemo to cache expensive derived computations across re-renders.
- Measure first with React DevTools Profiler before prematurely adding useMemo/useCallback everywhere.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. `useRef`, `useMemo` & `useCallback`
- **`useRef`:** 1) Input box-க்கு focus கொடுக்க (`inputRef.current.focus()`), 2) Re-render இல்லாமல் value சேமிக்க (timer IDs).
- **`useMemo`:** கனமான கணக்கீடுகளை (filtering/sorting 10,000 rows) dependencies மாறும்போது மட்டுமே மீண்டும் இயக்க.
- **`useCallback`:** Child component (`React.memo`) தேவையின்றி re-render ஆகாமல் function reference-ஐ நிலையாக வைக்க.
