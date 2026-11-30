# Day 33: Props, Children Prop & Component Composition

**Schedule:** Month 2 • Week 6 • Day 33 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Pass read-only data downward using props, destructure props with defaults, and build flexible wrapper layouts using the special children prop.

## 2. Key Takeaways
- Props flow one way (parent -> child) and must never be mutated by the child.
- Destructure props in function parameters with sensible default values.
- Use the children prop to build reusable Layout, Card, and Modal wrapper components.
- Composition (passing JSX as children/props) is preferred over inheritance in React.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Props & Component Composition
- **Props (Read-Only):** Parent component-லிருந்து Child component-க்கு data அனுப்பப் பயன்படுகிறது (Function arguments போல). Child component props-ஐ மாற்றக்கூடாது!
- **Destructuring:** `function Button({ label, variant = 'primary' })`.
- **`children` Prop:** `<Card><h2>Title</h2></Card>` என உள்ளே கொடுக்கும் JSX-ஐ `({ children })` மூலம் பெற்று render செய்யலாம்.
