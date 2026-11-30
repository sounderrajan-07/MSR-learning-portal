# Teaching Script — Day 34: Conditional Rendering & Rendering Lists with key

## Opening Hook (5 min)
"Today on Day 34, we master **Conditional Rendering & Rendering Lists with key** — Render dynamic UI branches with ternary (? :) and && (avoiding 0 leak!), and render arrays using .map() with stable unique key props."

## Concept Walkthrough
- Use ternary (? :) for if/else JSX and boolean && for conditional blocks.
- Convert counts to booleans (items.length > 0 && ...) so 0 is never rendered in UI.
- Always provide a stable unique key (like item.id) on elements returned by .map().
- Avoid using array index as key when list items can be reordered, added, or deleted.

## Live Coding Walkthrough
### Program 1: Safe List & Empty State Rendering
```jsx
export function LessonList({ lessons }) {
  if (lessons.length === 0) return <p>No lessons found.</p>;
  return (
    <ul>
      {lessons.map((l) => (
        <li key={l.id}>{l.dayNumber}: {l.title}</li>
      ))}
    </ul>
  );
}
```
- **Expected Output:** `Renders empty message or keyed list items.`
- **Explanation:** Uses early-return empty guard and unique key={l.id}.

### Program 2: Conditional Badge without 0 Leak
```jsx
export function UnreadBell({ count }) {
  return (
    <div>
      <span>Alerts</span>
      {count > 0 && <span className="badge">{count}</span>}
    </div>
  );
}
```
- **Expected Output:** `Hides badge cleanly when count is 0.`
- **Explanation:** Using count > 0 prevents React from rendering literal "0".
