# WEEKLY QUIZ — Month 1, Week 1 (Student Question Paper)
## Web Basics, Dev Tools, Git & Semantic HTML5 (Days 1–6)

- **Duration:** 45 Minutes | **Total Questions:** 15 | **Total Marks:** 30
- **Instructions:** Attempt all 15 questions without checking notes. Answers and explanations are in `WEEKLY_ANSWER_KEY.md`.

---

### Section A: Multiple Choice Questions (5 × 1 = 5 Marks)

**Q1.** You type `https://react.dev` into Chrome. Before your browser can send an HTTP request, which system translates `react.dev` into a numerical IP address?
- A) HTML5 Parser
- B) DNS (Domain Name System)
- C) Live Server
- D) Git Remote

**Q2.** Inside `pages/contact.html`, you want to display `logo.svg` located inside `assets/` at the project root. Which `src` path is correct?
- A) `assets/logo.svg`
- B) `../assets/logo.svg`
- C) `/pages/assets/logo.svg`
- D) `..\assets\logo.svg`

**Q3.** Which HTML5 landmark element should appear **at most once** per page to wrap the unique primary content?
- A) `<section>`
- B) `<article>`
- C) `<main>`
- D) `<header>`

**Q4.** Which attribute on `<input>` is **mandatory** for the browser to include that field's value when submitting a `<form>`?
- A) `placeholder`
- B) `class`
- C) `name`
- D) `title`

**Q5.** Which Git command records a permanent local snapshot of your **staged** changes?
- A) `git init`
- B) `git status`
- C) `git add .`
- D) `git commit -m "message"`

---

### Section B: Output / Behaviour Prediction (3 × 2 = 6 Marks)

**Q6.** A student opens `index.html` via Live Server, opens Chrome DevTools (`F12`) → **Elements** tab, changes `<h1>Hello</h1>` to `<h1>Updated</h1>`, and then presses `Ctrl+R` (Refresh). What appears on screen after refresh, and what HTTP status code is logged in the **Network** tab?

**Q7.** Predict what happens when a user submits this form with `email` left blank and `pass` set to `"123"` in Chrome:
```html
<form action="/login" method="post">
  <input id="e" name="email" type="email" required />
  <input id="p" name="pass" type="password" minlength="6" required />
  <button type="submit">Sign In</button>
</form>
```

**Q8.** A student writes three radio buttons:
```html
<input type="radio" name="tier1" value="free" /> Free
<input type="radio" name="tier2" value="pro" /> Pro
<input type="radio" name="tier3" value="team" /> Team
```
Predict what happens when the user clicks all three options one after another.

---

### Section C: Debugging Questions (2 × 2 = 4 Marks)

**Q9.** Identify **two** bugs in the following HTML snippet and write the corrected version:
```html
<ul>
  <h3>Core Skills</h3>
  <li>HTML5</li>
  <li>Git</li>
</ul>
```

**Q10.** A student edits `about.html`, runs `git commit -m "add bio"`, and Git prints: `Changes not staged for commit... no changes added to commit`. What step did the student miss, and what exact command sequence fixes it?

---

### Section D: Conceptual Questions (2 × 2.5 = 5 Marks)

**Q11.** Explain why developers use **VS Code Live Server** (`http://127.0.0.1:5500`) instead of double-clicking `index.html` (`file:///...`), and explain why `https://` is required for login pages.

**Q12.** Explain why HTML5 native validation (`required`, `minlength`) improves **User Experience (UX)** but does **not** provide real **Security**.

---

### Section E: Scenario-Based Questions (2 × 3 = 6 Marks)

**Q13.** You share your portfolio URL on WhatsApp, but the link preview shows a blank generic title and no summary. Which `<head>` tags are missing, and what exact tags should you add?

**Q14.** A blind user navigating your site with a screen reader reports two issues: (1) an embedded YouTube `<iframe>` is announced only as "frame", and (2) links say `"Click here"` three times in a row. How do you fix both issues in HTML5?

---

### Section F: Short Coding Question (1 × 4 = 4 Marks)

**Q15.** Write a valid, accessible HTML5 `<nav>` and `<section>` snippet containing:
1. A `<nav>` with `aria-label="Primary"` and an unordered list of 2 links (`index.html` and `pages/contact.html`).
2. A `<section>` with an `<h2>`, a `<figure>` containing an `<img>` (`assets/avatar.svg`, `alt="Profile avatar"`), and a `<figcaption>`.
