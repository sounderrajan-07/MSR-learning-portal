# Trainer Notes — Day 40: useEffect Hook, Dependency Arrays & Cleanup

**Schedule:** Month 2 • Week 7 • Day 40 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Synchronize React components with external systems (timers, subscriptions, document title, AbortController) using useEffect, master dependency array rules, and write cleanup functions.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- useEffect runs after React commits updates to the DOM.
- [] runs once on mount; [dep] runs on mount and whenever dep changes.
- Always include every reactive value used inside useEffect in its dependency array.
- Return a cleanup function to clear timers, event listeners, or abort in-flight fetches.

## Live Demo Code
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
