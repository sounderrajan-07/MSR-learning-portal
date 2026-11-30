# Teaching Script — Day 33: Props, Children Prop & Component Composition

## Opening Hook (5 min)
"Today on Day 33, we master **Props, Children Prop & Component Composition** — Pass read-only data downward using props, destructure props with defaults, and build flexible wrapper layouts using the special children prop."

## Concept Walkthrough
- Props flow one way (parent -> child) and must never be mutated by the child.
- Destructure props in function parameters with sensible default values.
- Use the children prop to build reusable Layout, Card, and Modal wrapper components.
- Composition (passing JSX as children/props) is preferred over inheritance in React.

## Live Coding Walkthrough
### Program 1: Reusable Card with children Prop
```jsx
export function Card({ title, children }) {
  return (
    <div className="rounded-xl border p-5 bg-white">
      <h3 className="font-bold mb-2">{title}</h3>
      <div>{children}</div>
    </div>
  );
}
```
- **Expected Output:** `Renders a titled card wrapping any nested JSX passed as children.`
- **Explanation:** Classic React composition pattern using the special children prop.

### Program 2: ActionButton with Default Prop
```jsx
export function ActionButton({ label, variant = 'primary', onClick }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}
```
- **Expected Output:** `Renders a configurable button defaulting to primary styling.`
- **Explanation:** Combines prop destructuring, default values, and event callback prop.
