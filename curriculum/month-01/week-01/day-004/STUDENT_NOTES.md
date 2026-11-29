# STUDENT NOTES — Day 4: HTML5 Forms, Inputs, Labels & Native Validation

- **Month / Week / Day:** Month 1 | Week 1 | Day 4
- **Topic:** Forms (`<form>`), `<label>`, Input Types, `<select>`, `<textarea>` & Validation
- **Difficulty:** Beginner
- **Prerequisites:** Days 1–3

---

## 1. What You Will Learn Today
- Build accessible forms with `<form>`, `<label>`, `<input>`, `<select>`, `<textarea>`, and `<button>`.
- Choose the right `type` (`text`, `email`, `password`, `number`, `radio`, `checkbox`).
- Add built-in browser validation (`required`, `minlength`, `min`, `max`).
- Understand why `name` and `method="post"` matter.

---

## 2. Essential Form Syntax
```html
<form action="/register" method="post">
  <label for="full-name">Full Name</label>
  <input id="full-name" name="fullName" type="text" required minlength="2" />

  <label for="email">Email Address</label>
  <input id="email" name="email" type="email" required />

  <button type="submit">Create Account</button>
</form>
```
- **`for` + `id`:** Connects `<label>` to `<input>` for screen readers and easy clicking.
- **`name`:** The key sent to the server (without `name`, the field is ignored on submit!).
- **`required` / `minlength`:** Browser checks rules before submitting.

---

## 3. Common Mistakes
1. Using `placeholder` instead of `<label>`.
2. Forgetting `name` on inputs.
3. Giving radio buttons different `name` attributes.
4. Using `method="get"` on password forms.
5. Assuming HTML validation cannot be bypassed in DevTools (`F12`).

---

## 4. Official Resources
- [MDN: Your First Form](https://developer.mozilla.org/en-US/docs/Learn/Forms/Your_first_form)
- [MDN: Client-Side Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
