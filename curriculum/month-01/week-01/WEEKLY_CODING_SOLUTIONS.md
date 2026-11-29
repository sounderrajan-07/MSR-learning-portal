# WEEKLY CODING SOLUTIONS — Month 1, Week 1

---

## Solution 1 — Task 1 (`schedule.html` — 10 Marks)
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Week 1 Schedule</title>
    <meta name="description" content="3-day study timetable for Week 1 MERN Stack foundations." />
  </head>
  <body>
    <header>
      <h1>Week 1 Study Schedule</h1>
    </header>
    <main>
      <table>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Topic</th>
            <th scope="col">Duration</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Day 1</td><td>How the Web Works &amp; VS Code</td><td>2.5 Hours</td></tr>
          <tr><td>Day 2</td><td>HTML5 Links, Images &amp; Paths</td><td>2.5 Hours</td></tr>
          <tr><td>Day 3</td><td>Lists, Tables &amp; Semantic HTML5</td><td>2.5 Hours</td></tr>
        </tbody>
      </table>
    </main>
    <footer>
      <p>&copy; 2026 MSR Learning Portal</p>
    </footer>
  </body>
</html>
```
- **Evaluation Criteria:** Boilerplate + meta (2m), `<header>/<main>/<footer>` with zero `<div>` (3m), `<thead>/<tbody>/<th scope="col">` (5m).

---

## Solution 2 — Task 2 (`index.html` & `pages/register.html` — 15 Marks)
```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MERN Bootcamp | Home</title>
  </head>
  <body>
    <header>
      <h1>MERN Bootcamp</h1>
      <nav aria-label="Primary">
        <ul>
          <li><a href="pages/register.html">Register Now</a></li>
          <li>
            <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
              MDN Documentation
            </a>
          </li>
        </ul>
      </nav>
    </header>
    <main>
      <img src="assets/badge.svg" alt="MERN Bootcamp badge" width="120" height="120" />
    </main>
  </body>
</html>
```
```html
<!-- pages/register.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Register | MERN Bootcamp</title>
  </head>
  <body>
    <header>
      <h1>Cohort Registration</h1>
      <nav aria-label="Breadcrumb">
        <ul><li><a href="../index.html">Back to Home</a></li></ul>
      </nav>
    </header>
    <main>
      <img src="../assets/badge.svg" alt="MERN Bootcamp badge" width="80" height="80" />
      <form action="/register" method="post">
        <div>
          <label for="full-name">Full Name</label>
          <input id="full-name" name="fullName" type="text" required minlength="2" />
        </div>
        <div>
          <label for="email">Email</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div>
          <label for="track">Track</label>
          <select id="track" name="track" required>
            <option value="">-- Choose Track --</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="fullstack">Full Stack</option>
          </select>
        </div>
        <fieldset>
          <legend>Study Mode</legend>
          <label><input type="radio" name="mode" value="online" required /> Online</label>
          <label><input type="radio" name="mode" value="in-person" /> In-Person</label>
        </fieldset>
        <button type="submit">Submit Registration</button>
      </form>
    </main>
  </body>
</html>
```
- **Alternative Valid Approach:** Wrapping `<input>` inside `<label>` for text inputs is valid HTML5, though explicit `for` + `id` is preferred for consistency.

---

## Solution 3 — Task 3 (`tech-launch/` Git + Accessible Landing Page — 15 Marks)
```text
# .gitignore
.env
.DS_Store
Thumbs.db
```
```bash
cd tech-launch
git init
git add index.html
git commit -m "feat: add accessible landing page with SEO and OG tags"
git add .gitignore README.md
git commit -m "chore: add gitignore and project documentation"
git status   # confirms .env is ignored
git log --oneline
```
- **Evaluation Criteria:** `index.html` landmarks + OG/SEO (6m), `alt`/`aria-label`/zero `404`s (4m), `.gitignore` ignoring `.env` + `README.md` + 2 commits (5m).
