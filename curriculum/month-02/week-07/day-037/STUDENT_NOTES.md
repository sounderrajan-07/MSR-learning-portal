# Day 37: useState Hook & Thinking in React State

**Schedule:** Month 2 • Week 7 • Day 37 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Add interactivity with useState(), understand asynchronous batched re-renders, use functional updater callbacks (prev => prev + 1), and update arrays/objects immutably.

## 2. Key Takeaways
- Calling a useState setter schedules a re-render with the new state value.
- Use functional updates setCount(prev => prev + 1) when the next state depends on the previous state.
- Never mutate state arrays or objects directly; always return a new copy.
- Hooks must be called at the top level of a React component, never inside loops or conditions.

## 3. Hands-On Practice Programs
### Program 1: Counter with Functional Updater
```jsx
import { useState } from 'react';
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>Clicks: {count}</button>
  );
}
```
- **Expected Output:** `Increments count reliably on every click.`
- **Explanation:** Uses functional state updater c => c + 1.

### Program 2: Immutable Array State Add
```jsx
import { useState } from 'react';
export function TagAdder() {
  const [tags, setTags] = useState(['React']);
  const add = () => setTags(prev => [...prev, `Tag-${prev.length + 1}`]);
  return <button onClick={add}>Tags: {tags.length}</button>;
}
```
- **Expected Output:** `Appends a new tag immutably using spread syntax.`
- **Explanation:** Creates a new array reference so React detects the change.

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. `useState` Hook & React State
- **State vs Normal Variable:** சாதாரண variable மாறினால் UI update ஆகாது; **`useState`** setter (`setCount`) அழைத்தால் மட்டுமே React component re-render ஆகும்.
- **Functional Update:** முந்தைய state-ஐச் சார்ந்து மாற்ற `setCount(prev => prev + 1)` பயன்படுத்துங்கள்.
- **Immutability:** Array/Object state-ஐ நேரடியாக `push()` செய்யாமல் `setItems(prev => [...prev, newItem])` எனப் புதிய copy கொடுக்கவும்.
