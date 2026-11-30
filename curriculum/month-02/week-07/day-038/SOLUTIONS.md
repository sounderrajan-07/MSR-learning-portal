# Solutions — Day 38: Controlled Inputs, Multi-Field Forms & State Updates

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
