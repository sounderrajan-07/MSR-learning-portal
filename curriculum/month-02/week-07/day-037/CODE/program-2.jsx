import { useState } from 'react';
export function TagAdder() {
  const [tags, setTags] = useState(['React']);
  const add = () => setTags(prev => [...prev, `Tag-${prev.length + 1}`]);
  return <button onClick={add}>Tags: {tags.length}</button>;
}
