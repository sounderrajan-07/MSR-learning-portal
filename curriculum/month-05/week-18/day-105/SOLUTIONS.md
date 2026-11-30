# Solutions — Day 105: Typing React Components, Props, Events & Hooks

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
