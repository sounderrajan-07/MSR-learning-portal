import React, { useState } from 'react';
interface CardProps { title: string; children: React.ReactNode; }
export function Card({ title, children }: CardProps) {
  const [val, setVal] = useState<string>('');
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setVal(e.target.value);
  return <div><h3>{title}</h3><input value={val} onChange={onChange} />{children}</div>;
}
