# Teaching Script — Day 40: useEffect Hook, Dependency Arrays & Cleanup

## Opening Hook (5 min)
"Today on Day 40, we master **useEffect Hook, Dependency Arrays & Cleanup** — Synchronize React components with external systems (timers, subscriptions, document title, AbortController) using useEffect, master dependency array rules, and write cleanup functions."

## Concept Walkthrough
- useEffect runs after React commits updates to the DOM.
- [] runs once on mount; [dep] runs on mount and whenever dep changes.
- Always include every reactive value used inside useEffect in its dependency array.
- Return a cleanup function to clear timers, event listeners, or abort in-flight fetches.

## Live Coding Walkthrough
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
