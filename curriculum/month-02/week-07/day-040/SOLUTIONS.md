# Solutions — Day 40: useEffect Hook, Dependency Arrays & Cleanup

### Program 1: Live Timer with Cleanup
```jsx
import { useEffect, useState } from 'react';
export function SessionTimer() {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSec(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{sec}s</span>;
}
```
- **Expected Output:** `Increments every second and clears interval cleanly on unmount.`
- **Explanation:** Prevents memory leaks and duplicate timers in StrictMode.

### Program 2: Syncing Document Title
```jsx
useEffect(() => {
  document.title = `Day ${day} | MSR Portal`;
}, [day]);
```
- **Expected Output:** `Updates browser tab title whenever day changes.`
- **Explanation:** Synchronizes external browser API with reactive prop/state.
