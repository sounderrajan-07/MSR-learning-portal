# Trainer Notes — Day 38: Controlled Inputs, Multi-Field Forms & State Updates

**Schedule:** Month 2 • Week 7 • Day 38 (150–180 min)

## Session Plan
1. **Recap (15 min):** Review prior day concepts & homework.
2. **Core Theory (40 min):** Bind form inputs to React state via value + onChange, handle multi-field forms cleanly with a single object state using computed property names [e.target.name], and reset forms on submit.
3. **Live Coding Demos (50 min):** Walk through Program 1 and Program 2 step by step.
4. **Guided Practice (45 min):** Easy, Medium, and Challenge exercises.
5. **Quiz & Wrap-Up (15 min):** 5-question comprehension check.

## Key Teaching Points
- A controlled input gets its value from React state and updates it via onChange.
- Use computed property [e.target.name]: value to manage multi-field forms with one handler.
- For checkboxes, read e.target.checked instead of e.target.value.
- Always call e.preventDefault() in onSubmit to handle form data in React without page reload.

## Live Demo Code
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
