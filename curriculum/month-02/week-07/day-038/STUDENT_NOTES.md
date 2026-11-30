# Day 38: Controlled Inputs, Multi-Field Forms & State Updates

**Schedule:** Month 2 • Week 7 • Day 38 | **Duration:** 2.5 – 3 Hours

## 1. Plain-English Overview
Bind form inputs to React state via value + onChange, handle multi-field forms cleanly with a single object state using computed property names [e.target.name], and reset forms on submit.

## 2. Key Takeaways
- A controlled input gets its value from React state and updates it via onChange.
- Use computed property [e.target.name]: value to manage multi-field forms with one handler.
- For checkboxes, read e.target.checked instead of e.target.value.
- Always call e.preventDefault() in onSubmit to handle form data in React without page reload.

## 3. Hands-On Practice Programs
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

## 4. Tamil Study Notes (தமிழ் குறிப்புகள்)
### 1. Controlled Inputs & Multi-Field Forms
- **Controlled Input:** Input-இன் `value={name}` மற்றும் `onChange={(e) => setName(e.target.value)}` இரண்டும் React state-ஆல் கட்டுப்படுத்தப்படும்.
- **Multi-Field Handler:** 5 inputs-க்கு 5 `useState` போடுவதற்குப் பதிலாக ஒரே `form` object state வைத்து `setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))` பயன்படுத்தலாம்!
