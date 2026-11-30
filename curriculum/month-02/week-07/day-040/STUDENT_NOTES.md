# Day 40: useEffect Hook, Dependency Arrays & Cleanup

**Schedule:** Month 2 • Week 7 • Day 40 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Synchronize React components with external systems (timers, subscriptions, document title, AbortController) using useEffect, master dependency array rules, and write cleanup functions.

## 2. Key Takeaways
- useEffect runs after React commits updates to the DOM.
- [] runs once on mount; [dep] runs on mount and whenever dep changes.
- Always include every reactive value used inside useEffect in its dependency array.
- Return a cleanup function to clear timers, event listeners, or abort in-flight fetches.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. `useEffect` Hook, Dependencies & Cleanup
- **3 Dependency Modes:**
  1. Array இல்லை: ஒவ்வொரு render-க்குப் பிறகும் இயங்கும்.
  2. `[]` (Empty array): Component mount ஆகும்போது **ஒரு முறை மட்டுமே** இயங்கும்.
  3. `[id, query]`: `id` அல்லது `query` மாறும்போது மட்டும் மீண்டும் இயங்கும்.
- **Cleanup Function:** `return () => clearInterval(timer);` — Memory leak-ஐத் தடுக்க component unmount ஆகும்போது அல்லது re-run ஆவதற்கு முன் இயங்கும்.
