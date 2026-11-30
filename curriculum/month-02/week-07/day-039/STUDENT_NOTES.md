# Day 39: Lifting State Up & Derived State Patterns

**Schedule:** Month 2 • Week 7 • Day 39 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Share state between sibling components by lifting it to their closest common parent, and avoid redundant state by computing derived values during render.

## 2. Key Takeaways
- Lift state to the closest common ancestor when two or more siblings need to stay in sync.
- Pass state down as props and state-updating callbacks back up as event props.
- Do not duplicate computable values in useState — compute derived state during render.
- Fewer useState variables mean fewer synchronization bugs.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Lifting State Up & Derived State
- **Lifting State Up:** இரண்டு sibling components ஒரே data-வைப் பகிர வேண்டுமெனில், அந்த state-ஐ அவற்றின் **பொதுவான Parent component**-க்கு உயர்த்தி props மூலம் பகிரவும்.
- **Derived State Anti-Pattern:** `totalPrice` அல்லது `filteredItems`-க்குத் தனி `useState` வைக்க வேண்டாம்! `items` state-லிருந்து render-போதே கணக்கிட்டு விடுங்கள்.
