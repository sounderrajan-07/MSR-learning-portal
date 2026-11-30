import { useState } from 'react';
export function MiniForm() {
  const [form, setForm] = useState({ email: '', password: '' });
  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  return <input name="email" value={form.email} onChange={handleChange} />;
}
