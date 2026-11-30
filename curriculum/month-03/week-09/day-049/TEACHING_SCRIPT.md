# Teaching Script — Day 49: React Hook Form: Uncontrolled Performance & Error Handling

## Opening Hook (5 min)
"Today on Day 49, we master **React Hook Form: Uncontrolled Performance & Error Handling** — Build fast forms with minimal re-renders using React Hook Form (useForm, register, handleSubmit, formState.errors) and uncontrolled inputs."

## Concept Walkthrough
- React Hook Form uses refs (uncontrolled inputs) to avoid re-rendering on every keystroke.
- register("fieldName", rules) wires inputs and validation rules cleanly.
- handleSubmit(onValid) prevents default submit and runs validation before calling onValid.
- Use formState.errors and isSubmitting to show inline errors and disable duplicate submits.

## Live Coding Walkthrough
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
