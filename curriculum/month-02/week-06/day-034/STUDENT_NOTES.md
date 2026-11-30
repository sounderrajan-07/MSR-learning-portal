# Day 34: Conditional Rendering & Rendering Lists with key

**Schedule:** Month 2 • Week 6 • Day 34 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Render dynamic UI branches with ternary (? :) and && (avoiding 0 leak!), and render arrays using .map() with stable unique key props.

## 2. Key Takeaways
- Use ternary (? :) for if/else JSX and boolean && for conditional blocks.
- Convert counts to booleans (items.length > 0 && ...) so 0 is never rendered in UI.
- Always provide a stable unique key (like item.id) on elements returned by .map().
- Avoid using array index as key when list items can be reordered, added, or deleted.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Conditional Rendering & Lists with `key`
- **Ternary & `&&`:** `{isLoggedIn ? <Dashboard /> : <Login />}`. `items.length > 0 && <List />` (கவனம்: `items.length && ...` எழுதினால் `0` திரையில் தெரியும்!).
- **Lists with `.map()`:** `{courses.map(c => <CourseCard key={c.id} course={c} />)}`.
- **`key` ஏன் அவசியம்?** எந்த item மாறியது/நீக்கப்பட்டது என்பதை React துல்லியமாக அறிய stable unique `id` கொடுக்க வேண்டும் (array index-ஐத் தவிர்க்கவும்).
