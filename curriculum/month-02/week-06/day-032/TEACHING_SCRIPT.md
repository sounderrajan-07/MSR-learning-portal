# Teaching Script — Day 32: JSX Syntax Rules, Expressions & Reusable Components

## Opening Hook (5 min)
"Today on Day 32, we master **JSX Syntax Rules, Expressions & Reusable Components** — Master JSX rules (single root / Fragment <></>, className instead of class, self-closing tags, camelCase attributes) and embed dynamic JavaScript expressions in curly braces {}."

## Concept Walkthrough
- JSX is syntactic sugar compiled to React.createElement() calls.
- Return a single parent element or React Fragment (<>...</>) from every component.
- Use className, htmlFor, and camelCase event props (onClick, onChange) in JSX.
- Curly braces {} accept JS expressions (values, ternaries, map), not statements like if/for.

## Live Coding Walkthrough
### Program 1: JSX Expressions & Fragment
```jsx
export function CourseHeader({ title, day }) {
  return (
    <>
      <span className="badge">Day {day}</span>
      <h2>{title.toUpperCase()}</h2>
    </>
  );
}
```
- **Expected Output:** `Renders badge and uppercased heading without an extra wrapper div.`
- **Explanation:** Uses Fragment <> and {} expression interpolation.

### Program 2: Reusable StatCard Component
```jsx
export function StatCard() {
  const streak = 7;
  return (
    <div className="card">
      <p>Current Streak: {streak} days</p>
      <small>{streak >= 7 ? 'Warrior!' : 'Keep going!'}</small>
    </div>
  );
}
```
- **Expected Output:** `Current Streak: 7 days — Warrior!`
- **Explanation:** Shows conditional ternary expression inside JSX.
