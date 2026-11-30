# Quiz — Day 49: React Hook Form: Uncontrolled Performance & Error Handling

**Q1.** How does React Hook Form minimize re-renders while typing?
   A) Uses Redux
   B) Uses uncontrolled inputs with refs
   C) Uses setTimeout
   D) Uses localStorage

**Q2.** Which RHF function connects an input to the form?
   A) bind()
   B) register()
   C) connect()
   D) watch()

**Q3.** Where are validation error messages stored in RHF?
   A) formState.errors
   B) form.alerts
   C) useEffect
   D) window.errors

**Q4.** Which flag is true while an async onSubmit handler is running?
   A) isPending
   B) isSubmitting
   C) isBusy
   D) isWaiting

**Q5.** What does handleSubmit(fn) do if validation fails?
   A) Calls fn with null
   B) Does not call fn and populates errors
   C) Reloads page
   D) Clears inputs

---
## Answer Key
- **Q1:** B (Uses uncontrolled inputs with refs)
- **Q2:** B (register())
- **Q3:** A (formState.errors)
- **Q4:** B (isSubmitting)
- **Q5:** B (Does not call fn and populates errors)
