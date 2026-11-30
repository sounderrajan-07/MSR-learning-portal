# Day 33 Code Demos — Props, Children Prop & Component Composition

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
