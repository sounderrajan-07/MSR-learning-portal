# Teaching Script — Day 37: useState Hook & Thinking in React State

## Opening Hook (5 min)
"Today on Day 37, we master **useState Hook & Thinking in React State** — Add interactivity with useState(), understand asynchronous batched re-renders, use functional updater callbacks (prev => prev + 1), and update arrays/objects immutably."

## Concept Walkthrough
- Calling a useState setter schedules a re-render with the new state value.
- Use functional updates setCount(prev => prev + 1) when the next state depends on the previous state.
- Never mutate state arrays or objects directly; always return a new copy.
- Hooks must be called at the top level of a React component, never inside loops or conditions.

## Live Coding Walkthrough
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
