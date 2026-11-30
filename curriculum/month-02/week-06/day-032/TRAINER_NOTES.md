# Trainer Notes — Day 32: JSX Syntax Rules, Expressions & Reusable Components

**Schedule:** Month 2 • Week 6 • Day 32 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Master JSX rules (single root / Fragment <></>, className instead of class, self-closing tags, camelCase attributes) and embed dynamic JavaScript expressions in curly braces {}.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- JSX is syntactic sugar compiled to React.createElement() calls.
- Return a single parent element or React Fragment (<>...</>) from every component.
- Use className, htmlFor, and camelCase event props (onClick, onChange) in JSX.
- Curly braces {} accept JS expressions (values, ternaries, map), not statements like if/for.

## Live Demo Code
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
