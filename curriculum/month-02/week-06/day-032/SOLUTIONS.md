# Solutions — Day 32: JSX Syntax Rules, Expressions & Reusable Components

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
