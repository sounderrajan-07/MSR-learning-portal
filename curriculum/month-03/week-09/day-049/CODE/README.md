# Day 49 Code Demos — React Hook Form: Uncontrolled Performance & Error Handling

### Program 1: RHF Login Form with Validation
```jsx
import { useForm } from 'react-hook-form';
export function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = (data) => console.log(data);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: 'Email required' })} />
      {errors.email && <span>{errors.email.message}</span>}
    </form>
  );
}
```
- **Expected Output:** `Validates email on submit with zero keystroke re-renders.`
- **Explanation:** Standard React Hook Form registration and error display.

### Program 2: Disabling Submit While Pending
```jsx
<button disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Submit'}</button>
```
- **Expected Output:** `Prevents double form submission during async API calls.`
- **Explanation:** Uses RHF built-in isSubmitting flag.
