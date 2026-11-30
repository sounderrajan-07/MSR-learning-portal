# Solutions — Day 46: Creating Custom Hooks for Reusable Logic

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
