# Teaching Script — Day 105: Typing React Components, Props, Events & Hooks

## Opening Hook (5 min)
"Today on Day 105, we master **Typing React Components, Props, Events & Hooks** — Write type-safe .tsx React components: typed props interfaces, ReactNode children, typed useState<T | null>, useRef<HTMLInputElement>, and form/click event handlers."

## Concept Walkthrough
- Type component props with interfaces and use React.ReactNode for children.
- Explicitly parameterize useState<User | null>(null) when initial state is null or empty array.
- Type DOM refs like useRef<HTMLInputElement>(null).
- Use React.FormEvent and React.ChangeEvent<HTMLInputElement> for form handlers.

## Live Coding Walkthrough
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
