# Trainer Notes — Day 37: useState Hook & Thinking in React State

**Schedule:** Month 2 • Week 7 • Day 37 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Add interactivity with useState(), understand asynchronous batched re-renders, use functional updater callbacks (prev => prev + 1), and update arrays/objects immutably.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Calling a useState setter schedules a re-render with the new state value.
- Use functional updates setCount(prev => prev + 1) when the next state depends on the previous state.
- Never mutate state arrays or objects directly; always return a new copy.
- Hooks must be called at the top level of a React component, never inside loops or conditions.

## Live Demo Code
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
