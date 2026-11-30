# Teaching Script — Day 39: Lifting State Up & Derived State Patterns

## Opening Hook (5 min)
"Today on Day 39, we master **Lifting State Up & Derived State Patterns** — Share state between sibling components by lifting it to their closest common parent, and avoid redundant state by computing derived values during render."

## Concept Walkthrough
- Lift state to the closest common ancestor when two or more siblings need to stay in sync.
- Pass state down as props and state-updating callbacks back up as event props.
- Do not duplicate computable values in useState — compute derived state during render.
- Fewer useState variables mean fewer synchronization bugs.

## Live Coding Walkthrough
### Program 1: Shared Search Filter (Lifted State)
```jsx
import { useState } from 'react';
export function CourseCatalog({ courses }) {
  const [query, setQuery] = useState('');
  const filtered = courses.filter(c => c.title.toLowerCase().includes(query.toLowerCase()));
  return <><input value={query} onChange={e => setQuery(e.target.value)} /><p>{filtered.length} matches</p></>;
}
```
- **Expected Output:** `Computes filtered courses directly from query state without extra useState.`
- **Explanation:** Combines lifted query state with derived filtered array.

### Program 2: Derived Cart Summary
```jsx
function CartSummary({ items }) {
  const subtotal = items.reduce((s, i) => s + i.price, 0);
  return <p>Subtotal: Rs.{subtotal}</p>;
}
```
- **Expected Output:** `Computes subtotal on render without redundant state.`
- **Explanation:** Eliminates out-of-sync subtotal state bugs.
