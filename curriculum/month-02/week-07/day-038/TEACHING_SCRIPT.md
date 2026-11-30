# Teaching Script — Day 38: Controlled Inputs, Multi-Field Forms & State Updates

## Opening Hook (5 min)
"Today on Day 38, we master **Controlled Inputs, Multi-Field Forms & State Updates** — Bind form inputs to React state via value + onChange, handle multi-field forms cleanly with a single object state using computed property names [e.target.name], and reset forms on submit."

## Concept Walkthrough
- A controlled input gets its value from React state and updates it via onChange.
- Use computed property [e.target.name]: value to manage multi-field forms with one handler.
- For checkboxes, read e.target.checked instead of e.target.value.
- Always call e.preventDefault() in onSubmit to handle form data in React without page reload.

## Live Coding Walkthrough
### Program 1: Multi-Field Login Form State
```jsx
import { useState } from 'react';
export function MiniForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  return <input name="email" value={form.email} onChange={handleChange} />;
}
```
- **Expected Output:** `Updates form.email dynamically using input name attribute.`
- **Explanation:** Scales cleanly to any number of named form inputs.

### Program 2: Controlled Checkbox Toggle
```jsx
const [agree, setAgree] = useState(false);
// <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
```
- **Expected Output:** `Reads boolean e.target.checked for checkbox state.`
- **Explanation:** Checkboxes bind to checked rather than value.
