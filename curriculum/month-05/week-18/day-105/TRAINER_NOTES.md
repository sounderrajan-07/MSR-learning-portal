# Trainer Notes — Day 105: Typing React Components, Props, Events & Hooks

**Schedule:** Month 5 • Week 18 • Day 105 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Write type-safe .tsx React components: typed props interfaces, ReactNode children, typed useState<T | null>, useRef<HTMLInputElement>, and form/click event handlers.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- Type component props with interfaces and use React.ReactNode for children.
- Explicitly parameterize useState<User | null>(null) when initial state is null or empty array.
- Type DOM refs like useRef<HTMLInputElement>(null).
- Use React.FormEvent and React.ChangeEvent<HTMLInputElement> for form handlers.

## Live Demo Code
### Program 1: Typed React Card & Form Event
```tsx
import React, { useState } from 'react';
interface CardProps { title: string; children: React.ReactNode; }
export function Card({ title, children }: CardProps) {
  const [val, setVal] = useState<string>('');
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setVal(e.target.value);
  return <div><h3>{title}</h3><input value={val} onChange={onChange} />{children}</div>;
}
```
- **Expected Output:** `Fully type-checked React component and input handler.`
- **Explanation:** Covers props, ReactNode, useState, and ChangeEvent.

### Program 2: Typed Input Ref
```tsx
// const inputRef = useRef<HTMLInputElement>(null);
// inputRef.current?.focus();
```
- **Expected Output:** `Autocompletes HTMLInputElement methods safely.`
- **Explanation:** Prevents null-ref type errors.
