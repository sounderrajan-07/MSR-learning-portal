# DAILY QUIZ — Day 4: HTML5 Forms, Inputs, Labels & Native Validation

## Part A: Questions
1. **[MCQ]** Why must radio buttons in the same group share the exact same `name` attribute?
   - A) For CSS styling  B) So only one option in the group can be selected at a time  C) To make them required  D) So they become checkboxes
2. **[Identify the Error]** Why will this field NOT send its value when the form submits?
   `<label for="city">City</label><input id="city" type="text" required />`
3. **[True / False]** Using `method="get"` on a login form is safe because `<input type="password">` hides the dots on screen.
4. **[MCQ]** Which attribute pairs `<label>` with `<input id="phone">`?
   - A) `name="phone"`  B) `for="phone"`  C) `target="phone"`  D) `ref="phone"`
5. **[Short Answer]** If `required` already blocks empty submissions in Chrome, why do we still need backend validation in Month 3?

## Part B: Answer Key
1. **B** — Sharing one `name` tells the browser those radio buttons belong to a single mutually exclusive choice.
2. It is missing the **`name`** attribute (e.g., `name="city"`). Without `name`, browsers omit the field from form submission.
3. **False** — `method="get"` appends the password in plain text right inside the URL (`?password=secret`)! Always use `method="post"`.
4. **B (`for="phone"`)**
5. Anyone can open DevTools (`F12`) and remove `required` or send raw HTTP requests via Postman. HTML validation is for UX; server validation is for security.
