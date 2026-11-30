# Day 32: JSX Syntax Rules, Expressions & Reusable Components

**Schedule:** Month 2 • Week 6 • Day 32 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Master JSX rules (single root / Fragment <></>, className instead of class, self-closing tags, camelCase attributes) and embed dynamic JavaScript expressions in curly braces {}.

## 2. Key Takeaways
- JSX is syntactic sugar compiled to React.createElement() calls.
- Return a single parent element or React Fragment (<>...</>) from every component.
- Use className, htmlFor, and camelCase event props (onClick, onChange) in JSX.
- Curly braces {} accept JS expressions (values, ternaries, map), not statements like if/for.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. JSX Syntax Rules & Reusable Components
- **JSX என்றால் என்ன?** JavaScript-க்குள் HTML போல எழுத உதவும் syntax (Babel/Vite இதை `React.createElement` ஆக மாற்றும்).
- **முக்கிய விதிகள்:**
  1. ஒரே ஒரு root element அல்லது **Fragment `<></>`** இருக்க வேண்டும்.
  2. `class`-க்குப் பதிலாக **`className`**, `for`-க்குப் பதிலாக **`htmlFor`**.
  3. `<img />`, `<input />` போன்ற tags கட்டாயம் close செய்யப்பட வேண்டும்.
  4. `{}` உள்ளே JS expressions (ternary, variables, `.map()`) எழுதலாம்.
