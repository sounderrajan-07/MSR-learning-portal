# Day 46: Creating Custom Hooks for Reusable Logic

**Schedule:** Month 2 • Week 8 • Day 46 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Extract duplicated stateful logic (useLocalStorage, useDebounce, useFetch) into clean custom hooks starting with the "use" prefix.

## 2. Key Takeaways
- Custom hook names must start with "use" so React enforces Hook rules.
- Two components calling the same custom hook get completely independent state.
- useDebounce delays rapid state changes (like search inputs) to save API calls.
- Custom hooks keep UI components focused on presentation rather than boilerplate.

## 3. Hands-On Practice Programs
### Program 1: useDebounce Custom Hook
```jsx
import { useEffect, useState } from 'react';
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}
```
- **Expected Output:** `Emits the latest value only after user pauses typing for 300ms.`
- **Explanation:** Classic production hook for search bars.

### Program 2: useToggle Custom Hook
```jsx
import { useState, useCallback } from 'react';
export function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle];
}
```
- **Expected Output:** `Returns [boolean, toggleFn] for modals, drawers, and dropdowns.`
- **Explanation:** Simplifies repetitive boolean toggle state.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Custom Hooks
- **Custom Hook என்றால் என்ன?** `use` என்ற பெயரில் தொடங்கும் ஒரு JS function; உள்ளே `useState`, `useEffect` போன்ற React hooks-ஐப் பயன்படுத்தி reusable logic-ஐப் பகிரலாம்.
- **உதாரணங்கள்:** `useLocalStorage`, `useDebounce` (search typing delay), `useFetch`.
- ஒவ்வொரு component-உம் custom hook-ஐ அழைக்கும்போது அதற்குத் **தனி state instance** கிடைக்கும்!
