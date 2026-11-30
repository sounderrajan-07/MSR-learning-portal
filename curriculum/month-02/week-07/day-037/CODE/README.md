# Day 37 Code Demos — useState Hook & Thinking in React State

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
